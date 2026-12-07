// GET /api/vote/results  with  Authorization: Bearer <ADMIN_TOKEN>
// → full counts at any time, plus the « why non » texts, for the instructor only.
import { json, erreur, fenetre, compter, egal, raisons } from './_lib.js';

async function digest(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestGet({ request, env }) {
  const attendu = env.ADMIN_TOKEN;
  if (!attendu || attendu.length < 16) return erreur(503, 'ADMIN_TOKEN is not configured.');
  const m = /^Bearer\s+(.+)$/i.exec(request.headers.get('authorization') || '');
  // Compare digests so the comparison is constant-time and length-independent.
  if (!m || !egal(await digest(m[1].trim()), await digest(attendu))) {
    return new Response(JSON.stringify({ ok: false, erreur: 'unauthorized' }), {
      status: 401,
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'www-authenticate': 'Bearer' }
    });
  }
  const f = fenetre(env);
  const c = await compter(env);
  return json({ ok: true, phase: f.phase ?? 'misconfigured', opens: f.opens, closes: f.closes, ...c, reasons: await raisons(env) });
}
