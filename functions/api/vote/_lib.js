// Shared logic for the POL-2000 student vote (Pages Functions under /api/vote/).
//
// Secrecy design:
//   voters  : hashed NI, roster email, has_voted flag, current code hash,
//             expiry, tries, rate-limit window. No voting timestamp.
//   ballots : a random id and the choice. No voter reference, no timestamp,
//             WITHOUT ROWID so table order is the random id, not insertion order.
// Marking the voter and inserting the ballot happen in one D1 batch (one
// transaction). Nothing here logs an NI, an email or a code next to a choice.

export const MAX_TRIES = 5;           // wrong codes allowed per code
export const MAX_CODES_PER_HOUR = 3;  // codes sent per NI per rolling hour
export const CODE_TTL_MS = 15 * 60 * 1000;
export const REASON_MAX = 1000;       // characters in the optional « why non »

// The optional reason: only with « non », trimmed, empty → null.
// Returns undefined when it is too long (the caller refuses the request).
export function lireRaison(body, choice) {
  if (choice !== 'non' || typeof body.reason !== 'string') return null;
  const r = body.reason.replace(/\r\n?/g, '\n').trim();
  if (!r) return null;
  if ([...r].length > REASON_MAX) return undefined;
  return r;
}

// Reasons for the instructor, in table order (by random id, not by time).
export async function raisons(env) {
  const r = await env.DB.prepare(
    `SELECT reason FROM ballots WHERE choice = 'non' AND reason IS NOT NULL`
  ).all();
  return (r.results || []).map((x) => x.reason);
}
const HOUR_MS = 60 * 60 * 1000;

export const DEFAULT_OPENS = '2026-12-05T22:00:00-05:00';
export const DEFAULT_CLOSES = '2026-12-07T23:59:00-05:00';

export const CONTACT = 'mail@mfoisy.com';
const NNBSP = ' ';

// ---------- responses ----------

export function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex'
    }
  });
}

export function erreur(status, message, extra = {}) {
  return json({ ok: false, erreur: message, ...extra }, status);
}

// POST bodies must be JSON: a cross-site HTML form cannot send that content type.
export async function lireJson(request) {
  const type = request.headers.get('content-type') || '';
  if (!type.toLowerCase().startsWith('application/json')) return null;
  try {
    const b = await request.json();
    return b && typeof b === 'object' ? b : null;
  } catch {
    return null;
  }
}

// ---------- window ----------

export function fenetre(env, now = Date.now()) {
  const opens = Date.parse(env.VOTE_OPENS || DEFAULT_OPENS);
  const closes = Date.parse(env.VOTE_CLOSES || DEFAULT_CLOSES);
  if (!Number.isFinite(opens) || !Number.isFinite(closes) || closes <= opens) {
    return { valide: false };
  }
  const phase = now < opens ? 'before' : now >= closes ? 'closed' : 'open';
  return {
    valide: true,
    phase,
    opens: new Date(opens).toISOString(),
    closes: new Date(closes).toISOString()
  };
}

// Returns an error Response when the vote is not open, else null.
export function refuserHorsFenetre(env) {
  const f = fenetre(env);
  if (!f.valide) return erreur(500, `Le vote est mal configuré. Écrivez à ${CONTACT}.`);
  if (f.phase === 'before') return erreur(403, `Le vote n'est pas encore ouvert.`, { phase: f.phase });
  if (f.phase === 'closed') return erreur(403, `Le vote est fermé.`, { phase: f.phase });
  return null;
}

// ---------- hashing ----------

const enc = new TextEncoder();

function hex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function hmac(secret, message) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(message)));
}

export function pepper(env) {
  const p = env.CODE_PEPPER;
  if (!p || p.length < 16) throw new Error('CODE_PEPPER missing or too short');
  return p;
}

// Must match deck/outils/vote/import-roster.mjs exactly.
export const hashNi = (env, ni) => hmac(pepper(env), `ni:${ni}`);
export const hashCode = (env, niHash, code) => hmac(pepper(env), `code:${niHash}:${code}`);

export function egal(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  return crypto.subtle.timingSafeEqual(enc.encode(a), enc.encode(b));
}

// Uniform 6-digit code (rejection sampling, no modulo bias).
export function nouveauCode() {
  const buf = new Uint32Array(1);
  const limite = Math.floor(0x100000000 / 1_000_000) * 1_000_000;
  for (;;) {
    crypto.getRandomValues(buf);
    if (buf[0] < limite) return String(buf[0] % 1_000_000).padStart(6, '0');
  }
}

// ---------- inputs ----------

export function lireNi(body) {
  const ni = String(body?.ni ?? '').replace(/\s+/g, '');
  return /^\d{9}$/.test(ni) ? ni : null;
}

export function lireCode(body) {
  const code = String(body?.code ?? '').replace(/\s+/g, '');
  return /^\d{6}$/.test(code) ? code : null;
}

export function masquer(courriel) {
  const [local, domaine] = String(courriel).split('@');
  return `${(local || '?').slice(0, 1)}***@${domaine || ''}`;
}

export const MSG_NI_INCONNU = `Ce NI n'est pas sur la liste du cours. Écrivez à ${CONTACT}.`;
export const MSG_NI_FORMAT = `Le NI compte 9 chiffres.`;
export const MSG_DEJA_VOTE = `Vous avez déjà voté. Un seul vote par personne.`;

export async function trouverVotant(env, niHash) {
  return env.DB.prepare('SELECT * FROM voters WHERE ni_hash = ?').bind(niHash).first();
}

// ---------- code attempts ----------

// Every attempt reserves one try atomically before the comparison, so
// parallel guesses cannot exceed MAX_TRIES. Returns { ok } or { reponse }.
export async function essayerCode(env, niHash, code) {
  const now = Date.now();
  const row = await env.DB.prepare(
    `UPDATE voters SET code_tries = code_tries + 1
       WHERE ni_hash = ?1 AND has_voted = 0 AND code_hash IS NOT NULL
         AND code_expires > ?2 AND code_tries < ?3
     RETURNING code_hash, code_tries`
  ).bind(niHash, now, MAX_TRIES).first();

  if (!row) {
    const v = await trouverVotant(env, niHash);
    if (!v) return { reponse: erreur(404, MSG_NI_INCONNU) };
    if (v.has_voted) return { reponse: erreur(409, MSG_DEJA_VOTE) };
    if (!v.code_hash) return { reponse: erreur(400, `Demandez d'abord un code.`) };
    if (v.code_expires <= now) return { reponse: erreur(410, `Ce code a expiré. Demandez-en un nouveau.`) };
    return { reponse: erreur(429, `Trop d'essais avec ce code. Demandez-en un nouveau.`) };
  }

  const attendu = await hashCode(env, niHash, code);
  if (!egal(attendu, row.code_hash)) {
    const restants = MAX_TRIES - row.code_tries;
    const msg = restants > 0
      ? `Code incorrect. Il vous reste ${restants} essai${restants > 1 ? 's' : ''}.`
      : `Code incorrect. Demandez un nouveau code.`;
    return { reponse: erreur(400, msg, { restants }) };
  }
  return { ok: true, codeHash: row.code_hash };
}

// ---------- cast transaction ----------

// The three statements of the cast batch (one D1 transaction), kept here so
// the test can run the exact same SQL. Parameters:
//   marquer  : ?1 token, ?2 ni_hash, ?3 code_hash read by this request, ?4 now, ?5 MAX_TRIES
//   inserer  : ?1 random ballot id, ?2 choice, ?3 ni_hash, ?4 token, ?5 reason (or NULL)
//   nettoyer : ?1 ni_hash, ?2 token
// A request that lost a race finds has_voted = 1 (or a NULL code_hash), marks
// nothing, and its INSERT finds no row carrying its token: no ballot.
export const CAST_SQL = {
  marquer: `UPDATE voters SET has_voted = 1, cast_token = ?1, code_hash = NULL, code_expires = NULL,
              code_tries = 0, rl_window_start = NULL, rl_count = 0
            WHERE ni_hash = ?2 AND has_voted = 0 AND code_hash = ?3 AND code_expires > ?4 AND code_tries <= ?5`,
  inserer: `INSERT INTO ballots (id, choice, reason)
              SELECT ?1, ?2, ?5 WHERE EXISTS (SELECT 1 FROM voters WHERE ni_hash = ?3 AND cast_token = ?4)`,
  nettoyer: `UPDATE voters SET cast_token = NULL WHERE ni_hash = ?1 AND cast_token = ?2`
};

// ---------- rate limit + code issue ----------

// Stores a new code hash if the NI is under its hourly quota. Returns true
// when a code may be sent.
export async function emettreCode(env, niHash, codeHash) {
  const now = Date.now();
  const res = await env.DB.prepare(
    `UPDATE voters SET
        rl_count = CASE WHEN rl_window_start IS NULL OR rl_window_start <= ?2 - ?3 THEN 1 ELSE rl_count + 1 END,
        rl_window_start = CASE WHEN rl_window_start IS NULL OR rl_window_start <= ?2 - ?3 THEN ?2 ELSE rl_window_start END,
        code_hash = ?4, code_expires = ?2 + ?5, code_tries = 0
      WHERE ni_hash = ?1 AND has_voted = 0
        AND (rl_window_start IS NULL OR rl_window_start <= ?2 - ?3 OR rl_count < ?6)`
  ).bind(niHash, now, HOUR_MS, codeHash, CODE_TTL_MS, MAX_CODES_PER_HOUR).run();
  return res.meta.changes === 1;
}

export function minutesAvantNouveauCode(v, now = Date.now()) {
  if (!v?.rl_window_start) return 0;
  return Math.max(1, Math.ceil((v.rl_window_start + HOUR_MS - now) / 60000));
}

// ---------- counts ----------

export async function compter(env) {
  const r = await env.DB.prepare(
    `SELECT
       (SELECT COUNT(*) FROM voters) AS roster,
       (SELECT COUNT(*) FROM voters WHERE has_voted = 1) AS voted,
       (SELECT COUNT(*) FROM ballots WHERE choice = 'oui') AS oui,
       (SELECT COUNT(*) FROM ballots WHERE choice = 'non') AS non`
  ).first();
  const roster = r.roster, voted = r.voted, oui = r.oui, non = r.non;
  return {
    roster,
    voted,
    oui,
    non,
    not_voted: roster - voted,
    // Both readings of unanimity are reported; the code does not choose.
    unanimous_of_votes_cast: voted > 0 && non === 0,
    unanimous_of_roster: roster > 0 && oui === roster,
    consistent: oui + non === voted
  };
}

// ---------- email ----------

export function contenuCourriel(code, url) {
  const subject = 'Votre code de vote — POL-2000';
  const text = [
    'Bonjour,',
    '',
    `Votre code pour voter sur la proposition du cours POL-2000${NNBSP}: ${code}`,
    '',
    `Il est valide 15 minutes. Entrez-le sur ${url}`,
    '',
    `Si vous n'avez pas demandé ce code, ignorez ce courriel. Le vote est secret${NNBSP}: ce courriel ne sert qu'à vérifier que vous êtes sur la liste du cours.`,
    '',
    'Laurence-Olivier M. Foisy',
    'POL-2000 Méthodologie quantitative, Université Laval'
  ].join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f6f6f3;color:#0c0e0f;font-family:'IBM Plex Mono',Menlo,Consolas,monospace;font-size:15px;line-height:1.55">
<div style="max-width:34rem;border:2px solid #0c0e0f;padding:20px 22px;background:#f6f6f3">
<p style="margin:0 0 12px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#5c6367">POL-2000 · Vote</p>
<p style="margin:0 0 12px">Bonjour,</p>
<p style="margin:0 0 8px">Votre code pour voter sur la proposition du cours POL-2000${NNBSP}:</p>
<p style="margin:0 0 16px;font-size:32px;font-weight:600;letter-spacing:.18em;color:#c6102e">${code}</p>
<p style="margin:0 0 12px">Il est valide 15 minutes. Entrez-le sur <a href="${url}" style="color:#c6102e">${url}</a></p>
<p style="margin:0 0 12px;color:#5c6367">Si vous n'avez pas demandé ce code, ignorez ce courriel. Le vote est secret${NNBSP}: ce courriel ne sert qu'à vérifier que vous êtes sur la liste du cours.</p>
<p style="margin:0;border-top:2px solid #0c0e0f;padding-top:10px;font-size:13px">Laurence-Olivier M. Foisy<br>POL-2000 Méthodologie quantitative, Université Laval</p>
</div></body></html>`;
  return { subject, text, html };
}

const EXPEDITEUR = { email: 'vote@pol2000.com', name: 'POL-2000' };

// Transport order:
//   1. DEV_LOG_CODES=1          → log to the console, send nothing (local only).
//   2. env.EMAIL (send_email)   → Email Service Workers binding, if the runtime has it.
//   3. CF_EMAIL_TOKEN + CF_ACCOUNT_ID → Email Service REST API.
//   4. otherwise                → refuse (never log codes in production).
export async function envoyerCode(env, to, code, url) {
  const { subject, text, html } = contenuCourriel(code, url);

  if (env.DEV_LOG_CODES === '1') {
    console.log(`[vote:dev] code ${code} pour ${to}`);
    return { ok: true, via: 'dev-log' };
  }

  if (env.EMAIL && typeof env.EMAIL.send === 'function') {
    await env.EMAIL.send({ to, from: EXPEDITEUR, subject, text, html });
    return { ok: true, via: 'binding' };
  }

  if (env.CF_EMAIL_TOKEN && env.CF_ACCOUNT_ID) {
    const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`, {
      method: 'POST',
      headers: { authorization: `Bearer ${env.CF_EMAIL_TOKEN}`, 'content-type': 'application/json' },
      body: JSON.stringify({ to, from: { address: EXPEDITEUR.email, name: EXPEDITEUR.name }, subject, text, html })
    });
    const body = await r.json().catch(() => ({}));
    if (!r.ok || body.success === false) {
      // Status and Cloudflare error codes only: no address, no code.
      console.error('[vote] email REST send failed', r.status, JSON.stringify(body.errors ?? []));
      return { ok: false };
    }
    if (Array.isArray(body.result?.permanent_bounces) && body.result.permanent_bounces.length) {
      console.error('[vote] email REST send: permanent bounce');
      return { ok: false };
    }
    return { ok: true, via: 'rest' };
  }

  console.error('[vote] no email transport configured (EMAIL binding or CF_EMAIL_TOKEN + CF_ACCOUNT_ID)');
  return { ok: false };
}
