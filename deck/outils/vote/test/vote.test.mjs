#!/usr/bin/env node
// End-to-end test of the vote API: real `wrangler pages dev` on the repo
// root, real local D1 (Miniflare's SQLite), the fake 5-student roster.
//
//   node deck/outils/vote/test/vote.test.mjs
//
// Three server runs on the same local database: window open, window closed,
// window not yet open. Codes are read from the server log (DEV_LOG_CODES=1).
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { CAST_SQL, MAX_TRIES, envoyerCode } from '../../../../functions/api/vote/_lib.js';

const ICI = dirname(fileURLToPath(import.meta.url));
const VOTE = resolve(ICI, '..');
const RACINE = resolve(VOTE, '../../..');
const W = join(RACINE, 'deck/node_modules/.bin/wrangler');
const CONF = join(VOTE, 'wrangler.toml');
const DBID = /database_id = "(.*)"/.exec(readFileSync(CONF, 'utf8'))[1];
const PEPPER = 'test-pepper-not-secret-0123456789';
const ADMIN = 'test-admin-token-0123456789';
const PORT = 8791;
const URL0 = `http://127.0.0.1:${PORT}`;

const ETAT = mkdtempSync(join(tmpdir(), 'pol2000-vote-test-'));
const S = ['100000001', '100000002', '100000003', '100000004', '100000005'];

let serveur = null;
let journal = '';
let echecs = 0, reussis = 0;

async function test(nom, f) {
  try {
    await f();
    reussis++;
    console.log(`  ok   ${nom}`);
  } catch (e) {
    echecs++;
    if (process.env.VOTE_DEBUG) console.log(journal.slice(-3000));
    if (e.cause) console.log("       cause:", e.cause.code ?? "", e.cause.message ?? e.cause);
    console.log(`  FAIL ${nom}\n       ${e.message.split('\n').join('\n       ')}`);
  }
}

function d1(args) {
  return execFileSync(W, ['d1', 'execute', 'pol2000-vote', '-c', CONF, '--local', '--persist-to', ETAT, ...args], {
    cwd: RACINE, stdio: ['ignore', 'pipe', 'pipe']
  }).toString();
}
function sql(commande) {
  const out = d1(['--json', '--command', commande]);
  return JSON.parse(out.slice(out.indexOf('[')))[0].results;
}

async function demarrer(opens, closes) {
  journal = '';
  serveur = spawn(W, [
    'pages', 'dev', '.', '--port', String(PORT), '--ip', '127.0.0.1', '--persist-to', ETAT,
    '--compatibility-date', '2026-12-01', '--d1', `DB=${DBID}`,
    '--binding', `CODE_PEPPER=${PEPPER}`, '--binding', 'DEV_LOG_CODES=1', '--binding', `ADMIN_TOKEN=${ADMIN}`,
    '--binding', `VOTE_OPENS=${opens}`, '--binding', `VOTE_CLOSES=${closes}`
  ], { cwd: RACINE, detached: true, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, NO_COLOR: '1' } });
  serveur.stdout.on('data', (d) => (journal += d));
  serveur.stderr.on('data', (d) => (journal += d));
  for (let i = 0; i < 120; i++) {
    try {
      const r = await fetch(`${URL0}/api/vote/status`);
      if (r.status === 200) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`pages dev did not start:\n${journal}`);
}

async function arreter() {
  if (!serveur) return;
  try { process.kill(-serveur.pid, 'SIGTERM'); } catch {}
  await new Promise((r) => setTimeout(r, 1500));
  serveur = null;
}

// The dev server closes idle keep-alive sockets; a request sent on one fails
// with UND_ERR_SOCKET before reaching the server, so one retry is safe.
async function envoyer(url, init) {
  try {
    return await fetch(url, init);
  } catch (e) {
    if (e.cause?.code !== 'UND_ERR_SOCKET') throw e;
    return fetch(url, init);
  }
}

async function post(chemin, corps, type = 'application/json') {
  const r = await envoyer(`${URL0}/api/vote/${chemin}`, {
    method: 'POST', headers: { 'content-type': type }, body: type === 'application/json' ? JSON.stringify(corps) : corps
  });
  return { status: r.status, body: await r.json() };
}
async function get(chemin, headers = {}) {
  const r = await envoyer(`${URL0}/api/vote/${chemin}`, { headers });
  return { status: r.status, body: await r.json() };
}

// Asks for a code and returns it from the dev log.
async function code(ni) {
  const r = await post('code', { ni });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  for (let i = 0; i < 20; i++) {
    const m = [...journal.matchAll(/\[vote:dev\] code (\d{6}) pour (\S+)/g)];
    const dernier = m.at(-1);
    if (dernier && dernier.index > (code.vu ?? -1)) {
      code.vu = dernier.index;
      return { code: dernier[1], courriel: dernier[2], reponse: r.body };
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('code not found in the dev log');
}
const faux = (c) => String((Number(c) + 1) % 1_000_000).padStart(6, '0');

async function main() {
  console.log(`local D1: ${ETAT}`);
  d1(['--file', join(VOTE, 'schema.sql')]);
  const sortie = join(ETAT, 'voters.sql');
  execFileSync('node', [join(VOTE, 'import-roster.mjs'), join(ICI, 'roster-fictif.csv'), sortie, '--domain', 'example.com'], {
    env: { ...process.env, CODE_PEPPER: PEPPER }, stdio: 'inherit'
  });
  d1(['--file', sortie]);

  // The production mail path, with fetch and console stubbed: no server, no email sent.
  console.log('\n[email transport]');
  const avecStubs = async (reponse, f) => {
    const fetch0 = globalThis.fetch, log0 = console.log, err0 = console.error;
    const appels = [], logs = [];
    globalThis.fetch = async (url, init) => {
      appels.push({ url, init });
      return new Response(JSON.stringify(reponse.body), { status: reponse.status ?? 200 });
    };
    console.log = (...a) => logs.push(a.join(' '));
    console.error = (...a) => logs.push(a.join(' '));
    try { return await f(appels, logs); } finally { globalThis.fetch = fetch0; console.log = log0; console.error = err0; }
  };
  const REST = { CF_EMAIL_TOKEN: 'tok-123', CF_ACCOUNT_ID: 'acct-456' };
  await test('REST: right endpoint, token, sender, subject, code in text and html', () =>
    avecStubs({ body: { success: true, result: { delivered: ['a@ulaval.ca'], permanent_bounces: [], queued: [] } } }, async (appels) => {
      const r = await envoyerCode(REST, 'a@ulaval.ca', '048213', 'https://pol2000.com/vote/');
      assert.deepEqual(r, { ok: true, via: 'rest' });
      assert.equal(appels.length, 1);
      assert.equal(appels[0].url, 'https://api.cloudflare.com/client/v4/accounts/acct-456/email/sending/send');
      assert.equal(appels[0].init.method, 'POST');
      assert.equal(appels[0].init.headers.authorization, 'Bearer tok-123');
      const b = JSON.parse(appels[0].init.body);
      assert.equal(b.to, 'a@ulaval.ca');
      assert.deepEqual(b.from, { address: 'vote@pol2000.com', name: 'POL-2000' });
      assert.equal(b.subject, 'Votre code de vote — POL-2000');
      assert.ok(b.text.includes('048213') && b.html.includes('048213'));
      assert.ok(b.text.includes('https://pol2000.com/vote/'));
    }));
  for (const [nom, rep] of [
    ['HTTP 403', { status: 403, body: { success: false, errors: [{ code: 10000 }] } }],
    ['success:false', { body: { success: false, errors: [{ code: 1 }] } }],
    ['permanent bounce', { body: { success: true, result: { delivered: [], permanent_bounces: ['a@ulaval.ca'], queued: [] } } }]
  ]) {
    await test(`REST failure (${nom}) → ok:false, log without code or address`, () =>
      avecStubs(rep, async (appels, logs) => {
        const r = await envoyerCode(REST, 'a@ulaval.ca', '048213', 'https://pol2000.com/vote/');
        assert.equal(r.ok, false);
        assert.ok(!logs.join('\n').includes('048213') && !logs.join('\n').includes('a@ulaval.ca'), logs.join('\n'));
      }));
  }
  await test('no transport configured → ok:false, nothing sent, code never logged', () =>
    avecStubs({ body: {} }, async (appels, logs) => {
      const r = await envoyerCode({}, 'a@ulaval.ca', '048213', 'https://pol2000.com/vote/');
      assert.equal(r.ok, false);
      assert.equal(appels.length, 0);
      assert.ok(!logs.join('\n').includes('048213'));
    }));
  await test('EMAIL binding (if present) gets { email, name } sender and wins over REST', () =>
    avecStubs({ body: {} }, async (appels) => {
      const recus = [];
      const env = { ...REST, EMAIL: { send: async (m) => { recus.push(m); return { messageId: 'm1' }; } } };
      const r = await envoyerCode(env, 'a@ulaval.ca', '048213', 'https://pol2000.com/vote/');
      assert.deepEqual(r, { ok: true, via: 'binding' });
      assert.equal(appels.length, 0);
      assert.deepEqual(recus[0].from, { email: 'vote@pol2000.com', name: 'POL-2000' });
      assert.equal(recus[0].to, 'a@ulaval.ca');
      assert.ok(recus[0].text.includes('048213'));
    }));
  await test('DEV_LOG_CODES=1 logs instead of sending, even with REST configured', () =>
    avecStubs({ body: {} }, async (appels, logs) => {
      const r = await envoyerCode({ ...REST, DEV_LOG_CODES: '1' }, 'a@ulaval.ca', '048213', 'u');
      assert.equal(r.via, 'dev-log');
      assert.equal(appels.length, 0);
      assert.ok(logs.join('').includes('048213'));
    }));

  console.log('\n[roster import]');
  await test('5 students imported, NI hashed, emails from the roster', () => {
    const v = sql('SELECT ni_hash, email, has_voted FROM voters ORDER BY email');
    assert.equal(v.length, 5);
    assert.ok(v.every((r) => /^[0-9a-f]{64}$/.test(r.ni_hash) && r.has_voted === 0));
    assert.ok(!readFileSync(sortie, 'utf8').includes('100000001'), 'NI in clear in the SQL');
    assert.ok(!readFileSync(sortie, 'utf8').includes('Tremblay'), 'name in the SQL');
  });
  await test('re-import keeps has_voted (upsert)', () => {
    sql(`UPDATE voters SET has_voted = 1 WHERE email LIKE 'lea.%'`);
    d1(['--file', sortie]);
    assert.equal(sql(`SELECT has_voted FROM voters WHERE email LIKE 'lea.%'`)[0].has_voted, 1);
    sql(`UPDATE voters SET has_voted = 0 WHERE email LIKE 'lea.%'`);
  });
  await test('import refuses a non-ulaval roster without --domain', () => {
    assert.throws(() => execFileSync('node', [join(VOTE, 'import-roster.mjs'), join(ICI, 'roster-fictif.csv'), join(ETAT, 'x.sql')], {
      env: { ...process.env, CODE_PEPPER: PEPPER }, stdio: 'pipe'
    }));
  });
  await test('import refuses to write inside the git repository', () => {
    assert.throws(() => execFileSync('node', [join(VOTE, 'import-roster.mjs'), join(ICI, 'roster-fictif.csv'), join(ICI, 'out', 'voters.sql'), '--domain', 'example.com'], {
      env: { ...process.env, CODE_PEPPER: PEPPER, VOTE_ALLOW_IN_REPO: '' }, stdio: 'pipe'
    }));
  });

  // ------------------------------------------------------------ window open
  await demarrer('2026-01-01T00:00:00-05:00', '2027-01-01T00:00:00-05:00');
  console.log('\n[window open]');

  await test('status while open: live count, nothing about who', async () => {
    const r = await get('status');
    assert.equal(r.status, 200);
    assert.deepEqual(Object.keys(r.body).sort(), ['closes', 'non', 'not_voted', 'ok', 'opens', 'oui', 'phase', 'roster', 'unanimous_of_roster', 'unanimous_of_votes_cast', 'voted']);
    assert.equal(r.body.oui, 0);
    assert.equal(r.body.non, 0);
    assert.equal(r.body.phase, 'open');
    assert.equal(r.body.roster, 5);
    assert.equal(r.body.voted, 0);
  });

  await test('unknown NI: the agreed message', async () => {
    const r = await post('code', { ni: '999999999' });
    assert.equal(r.status, 404);
    assert.equal(r.body.erreur, "Ce NI n'est pas sur la liste du cours. Écrivez à mail@mfoisy.com.");
  });
  await test('malformed NI refused', async () => {
    assert.equal((await post('code', { ni: '12345' })).status, 400);
    assert.equal((await post('code', { ni: '1234567890' })).status, 400);
  });
  await test('non-JSON body refused (no cross-site form posts)', async () => {
    assert.equal((await post('code', `ni=${S[0]}`, 'application/x-www-form-urlencoded')).status, 415);
  });

  let s1;
  await test('happy path: code → verify → cast « oui »', async () => {
    s1 = await code(S[0]);
    assert.equal(s1.courriel, 'julie.tremblay.1@example.com');
    assert.equal(s1.reponse.courriel, 'j***@example.com');
    const v = await post('verify', { ni: S[0], code: s1.code });
    assert.equal(v.status, 200, JSON.stringify(v.body));
    const c = await post('cast', { ni: S[0], code: s1.code, choice: 'oui', reason: 'ignoré avec un Oui' });
    assert.equal(c.status, 200, JSON.stringify(c.body));
    assert.equal((await get('status')).body.voted, 1);
  });
  await test('code is stored hashed, never in clear', () => {
    const v = sql(`SELECT * FROM voters WHERE email LIKE 'marc-andre.%'`)[0];
    assert.equal(v.code_hash, null);
    const tout = JSON.stringify(sql('SELECT * FROM voters'));
    assert.ok(!tout.includes(s1.code), 'a code appears in clear');
  });
  await test('double vote with the same code refused', async () => {
    const c = await post('cast', { ni: S[0], code: s1.code, choice: 'non' });
    assert.equal(c.status, 409);
    assert.equal((await get('status')).body.voted, 1);
    assert.equal(sql('SELECT COUNT(*) n FROM ballots')[0].n, 1);
  });
  await test('after voting, no new code is sent', async () => {
    const r = await post('code', { ni: S[0] });
    assert.equal(r.status, 409);
  });

  let s2;
  await test('wrong code: counts down, 5th wrong try kills the code', async () => {
    s2 = await code(S[1]);
    for (let i = 1; i <= 5; i++) {
      const r = await post('verify', { ni: S[1], code: faux(s2.code) });
      assert.equal(r.status, 400, JSON.stringify(r.body));
      assert.equal(r.body.restants, 5 - i);
    }
    const ok = await post('verify', { ni: S[1], code: s2.code });
    assert.equal(ok.status, 429, 'the right code must be refused after 5 wrong tries');
    const c = await post('cast', { ni: S[1], code: s2.code, choice: 'oui' });
    assert.equal(c.status, 429);
  });
  await test('too many tries also holds under 20 parallel guesses', async () => {
    const s = await code(S[1]);
    const r = await Promise.all(Array.from({ length: 20 }, (_, i) =>
      post('verify', { ni: S[1], code: String((Number(s.code) + 1 + i) % 1e6).padStart(6, '0') })));
    assert.equal(r.filter((x) => x.status === 400).length, 5, r.map((x) => x.status).join(','));
    assert.equal(r.filter((x) => x.status === 429).length, 15);
  });
  await test('two (five) parallel casts with the same valid code → one ballot', async () => {
    const s = await code(S[1]); // third code this hour for this NI
    assert.equal((await post('verify', { ni: S[1], code: s.code })).status, 200);
    const avant = sql('SELECT COUNT(*) n FROM ballots')[0].n;
    const r = await Promise.all(Array.from({ length: 5 }, () => post('cast', { ni: S[1], code: s.code, choice: 'oui' })));
    const statuts = r.map((x) => x.status).sort();
    assert.equal(statuts.filter((x) => x === 200).length, 1, statuts.join(','));
    assert.ok(statuts.filter((x) => x !== 200).every((x) => x === 409), statuts.join(','));
    assert.equal(sql('SELECT COUNT(*) n FROM ballots')[0].n, avant + 1);
    assert.equal(sql('SELECT COUNT(*) n FROM voters WHERE has_voted = 1')[0].n, 2);
  });

  // Locally, requests rarely interleave between the code check and the batch,
  // so the race loser is played directly: the exact cast SQL, run as a second
  // request that read a valid code just before the winner committed.
  const transaction = (p) => {
    const lit = (v) => (v === null || v === undefined ? 'NULL' : typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`);
    const bind = (q, vals) => q.replace(/\?(\d)/g, (_, i) => lit(vals[Number(i) - 1]));
    return [
      bind(CAST_SQL.marquer, [p.jeton, p.ni_hash, p.code_hash, p.now, MAX_TRIES]),
      bind(CAST_SQL.inserer, [p.id, p.choice, p.ni_hash, p.jeton, p.reason ?? null]),
      bind(CAST_SQL.nettoyer, [p.ni_hash, p.jeton])
    ].join(';\n');
  };
  await test('cast transaction: race loser inserts no ballot, fresh voter inserts one', () => {
    const now = Date.now();
    const fresh = sql(`SELECT ni_hash FROM voters WHERE email LIKE 'lea.%'`)[0].ni_hash;
    sql(`UPDATE voters SET code_hash = 'h-test', code_expires = ${now + 600000}, code_tries = 1 WHERE ni_hash = '${fresh}'`);
    const avant = sql('SELECT COUNT(*) n FROM ballots')[0].n;
    // winner
    d1(['--command', transaction({ jeton: 'tok-A', ni_hash: fresh, code_hash: 'h-test', now, id: 'ballot-A', choice: 'non' })]);
    assert.equal(sql('SELECT COUNT(*) n FROM ballots')[0].n, avant + 1, 'winner must insert one ballot');
    // loser: same code hash it read before the winner committed
    d1(['--command', transaction({ jeton: 'tok-B', ni_hash: fresh, code_hash: 'h-test', now, id: 'ballot-B', choice: 'oui' })]);
    assert.equal(sql('SELECT COUNT(*) n FROM ballots')[0].n, avant + 1, 'race loser inserted a second ballot');
    assert.equal(sql(`SELECT cast_token FROM voters WHERE ni_hash = '${fresh}'`)[0].cast_token, null);
    // undo, so the rest of the run sees Léa as not having voted
    sql(`DELETE FROM ballots WHERE id = 'ballot-A'`);
    sql(`UPDATE voters SET has_voted = 0 WHERE ni_hash = '${fresh}'`);
  });
  await test('expired code refused', async () => {
    const s = await code(S[2]);
    sql(`UPDATE voters SET code_expires = 1 WHERE email LIKE 'emilie.%'`);
    const v = await post('verify', { ni: S[2], code: s.code });
    assert.equal(v.status, 410, JSON.stringify(v.body));
    const c = await post('cast', { ni: S[2], code: s.code, choice: 'non' });
    assert.equal(c.status, 410);
  });
  await test('an older code stops working once a new one is sent', async () => {
    const a = await code(S[2]);
    const b = await code(S[2]);
    // Two random codes collide one time in a million: skip the check then.
    if (a.code !== b.code) assert.equal((await post('verify', { ni: S[2], code: a.code })).status, 400);
  });
  await test('rate limit: at most 3 codes per NI per hour', async () => {
    for (let i = 0; i < 3; i++) await code(S[3]);
    const r = await post('code', { ni: S[3] });
    assert.equal(r.status, 429);
    assert.match(r.body.erreur, /Réessayez dans \d+ minute/);
  });
  await test('cast « non » with a reason for a third student (too long refused first, code kept)', async () => {
    const s = await code(S[4]);
    const long = await post('cast', { ni: S[4], code: s.code, choice: 'non', reason: 'x'.repeat(1001) });
    assert.equal(long.status, 400, JSON.stringify(long.body));
    assert.match(long.body.erreur, /1000 caractères/);
    assert.equal((await post('cast', { ni: S[4], code: s.code, choice: 'non', reason: "  Je veux faire l'examen.\r\n  " })).status, 200);
    assert.deepEqual(sql(`SELECT reason FROM ballots WHERE reason IS NOT NULL`).map((x) => x.reason), ["Je veux faire l'examen."]);
  });
  await test('invalid choice refused', async () => {
    assert.equal((await post('cast', { ni: S[2], code: '000000', choice: 'peut-être' })).status, 400);
  });

  await test('admin results: no token → 401, wrong token → 401', async () => {
    assert.equal((await get('results')).status, 401);
    assert.equal((await get('results', { authorization: 'Bearer nope' })).status, 401);
    assert.equal((await get('results', { authorization: `Basic ${ADMIN}` })).status, 401);
  });
  await test('admin results with the token: full counts while open', async () => {
    const r = await get('results', { authorization: `Bearer ${ADMIN}` });
    assert.equal(r.status, 200);
    assert.equal(r.body.phase, 'open');
    assert.equal(r.body.roster, 5);
    assert.equal(r.body.voted, 3);
    assert.equal(r.body.oui, 2);
    assert.equal(r.body.non, 1);
    assert.equal(r.body.not_voted, 2);
    assert.equal(r.body.unanimous_of_votes_cast, false);
    assert.equal(r.body.unanimous_of_roster, false);
    assert.equal(r.body.consistent, true);
    assert.deepEqual(r.body.reasons, ["Je veux faire l'examen."]);
  });

  await test('ballots table holds nothing but the choice and the optional reason (plus a random id)', () => {
    const cols = sql('PRAGMA table_info(ballots)').map((c) => c.name).sort();
    assert.deepEqual(cols, ['choice', 'id', 'reason']);
    const ddl = sql(`SELECT sql FROM sqlite_master WHERE name = 'ballots'`)[0].sql;
    assert.match(ddl, /WITHOUT ROWID/);
    const b = sql('SELECT * FROM ballots');
    assert.equal(b.length, 3);
    assert.ok(b.every((x) => /^[0-9a-f-]{36}$/.test(x.id) && ['oui', 'non'].includes(x.choice)));
    // The id is random, not derived from the voter: no voter hash or token matches it.
    const voters = sql('SELECT ni_hash, cast_token FROM voters');
    assert.ok(voters.every((v) => v.cast_token === null), 'cast_token left behind');
    assert.ok(b.every((x) => !voters.some((v) => v.ni_hash.includes(x.id.replace(/-/g, '')))));
  });
  await test('voters table has no voting timestamp', () => {
    const cols = sql('PRAGMA table_info(voters)').map((c) => c.name);
    assert.deepEqual(cols, ['ni_hash', 'email', 'has_voted', 'code_hash', 'code_expires', 'code_tries', 'rl_window_start', 'rl_count', 'cast_token']);
    const votes = sql('SELECT * FROM voters WHERE has_voted = 1');
    assert.ok(votes.every((v) => v.code_expires === null && v.rl_window_start === null && v.code_hash === null),
      'a voter row still carries a time after voting');
  });
  await test('server log never shows a choice', () => {
    assert.ok(!/\b(oui|non)\b/i.test(journal.replace(/\[wrangler:info\].*$/gm, '')), 'a choice appears in the log');
  });

  await arreter();

  // ----------------------------------------------------------- window closed
  await demarrer('2026-01-01T00:00:00-05:00', '2026-02-01T00:00:00-05:00');
  console.log('\n[window closed]');
  await test('cast and code refused after closing', async () => {
    const c = await post('code', { ni: S[2] });
    assert.equal(c.status, 403);
    assert.equal(c.body.erreur, 'Le vote est fermé.');
    assert.equal((await post('cast', { ni: S[2], code: '123456', choice: 'oui' })).status, 403);
    assert.equal((await post('verify', { ni: S[2], code: '123456' })).status, 403);
  });
  await test('status after closing: full count and both unanimity readings', async () => {
    const r = await get('status');
    assert.equal(r.body.phase, 'closed');
    assert.equal(r.body.oui, 2);
    assert.equal(r.body.non, 1);
    assert.equal(r.body.not_voted, 2);
    assert.equal(r.body.unanimous_of_votes_cast, false);
    assert.equal(r.body.unanimous_of_roster, false);
  });
  await test('both unanimity flags when every voter said oui', async () => {
    sql(`UPDATE ballots SET choice = 'oui'`);
    let r = await get('status');
    assert.equal(r.body.unanimous_of_votes_cast, true);
    assert.equal(r.body.unanimous_of_roster, false);
    sql(`UPDATE voters SET has_voted = 1`);
    sql(`INSERT INTO ballots (id, choice) VALUES ('t1', 'oui'), ('t2', 'oui')`);
    r = await get('status');
    assert.equal(r.body.unanimous_of_roster, true);
  });
  await arreter();

  // --------------------------------------------------------- not yet open
  await demarrer('2030-01-01T00:00:00-05:00', '2030-02-01T00:00:00-05:00');
  console.log('\n[window not yet open]');
  await test('code refused before opening', async () => {
    const r = await post('code', { ni: S[2] });
    assert.equal(r.status, 403);
    assert.equal(r.body.erreur, "Le vote n'est pas encore ouvert.");
  });
  await test('status before opening: phase before, live count present', async () => {
    const r = await get('status');
    assert.equal(r.body.phase, 'before');
    assert.equal(typeof r.body.oui, 'number');
  });
  await arreter();
}

try {
  await main();
} catch (e) {
  echecs++;
  console.error(e);
} finally {
  await arreter();
  rmSync(ETAT, { recursive: true, force: true });
  console.log(`\n${reussis} passed, ${echecs} failed`);
  process.exit(echecs ? 1 : 0);
}
