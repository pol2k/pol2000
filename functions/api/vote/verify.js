// POST /api/vote/verify  { ni, code }  → checks the code without using it up.
// A wrong code costs one try; a right one is refunded so the vote can follow.
import { json, erreur, lireJson, lireNi, lireCode, refuserHorsFenetre, hashNi, essayerCode, MSG_NI_FORMAT } from './_lib.js';

export async function onRequestPost({ request, env }) {
  const ferme = refuserHorsFenetre(env);
  if (ferme) return ferme;

  const body = await lireJson(request);
  if (!body) return erreur(415, 'Requête invalide.');
  const ni = lireNi(body);
  if (!ni) return erreur(400, MSG_NI_FORMAT);
  const code = lireCode(body);
  if (!code) return erreur(400, 'Le code compte 6 chiffres.');

  const niHash = await hashNi(env, ni);
  const r = await essayerCode(env, niHash, code);
  if (r.reponse) return r.reponse;

  await env.DB.prepare('UPDATE voters SET code_tries = MAX(code_tries - 1, 0) WHERE ni_hash = ?').bind(niHash).run();
  return json({ ok: true });
}
