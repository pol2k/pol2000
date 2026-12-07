// POST /api/vote/cast  { ni, code, choice }  → records one secret ballot.
//
// One D1 batch = one transaction:
//   1. mark the voter (only if not yet voted and the code is still the right,
//      unexpired one) and tag the row with a per-request random token;
//   2. insert the ballot only if that exact token is now on the row;
//   3. clear the token.
// Two parallel casts with the same code: the second UPDATE matches no row,
// so its INSERT inserts nothing. The ballot row holds only a random id and
// the choice (plus, for a « non », the optional reason). Nothing is logged here.
import { json, erreur, lireJson, lireNi, lireCode, refuserHorsFenetre, hashNi, essayerCode, MSG_NI_FORMAT, MSG_DEJA_VOTE, MAX_TRIES, CAST_SQL, lireRaison, REASON_MAX } from './_lib.js';

export async function onRequestPost({ request, env }) {
  const ferme = refuserHorsFenetre(env);
  if (ferme) return ferme;

  const body = await lireJson(request);
  if (!body) return erreur(415, 'Requête invalide.');
  const ni = lireNi(body);
  if (!ni) return erreur(400, MSG_NI_FORMAT);
  const code = lireCode(body);
  if (!code) return erreur(400, 'Le code compte 6 chiffres.');
  const choice = body.choice;
  if (choice !== 'oui' && choice !== 'non') return erreur(400, 'Choisissez Oui ou Non.');
  const raison = lireRaison(body, choice);
  if (raison === undefined) return erreur(400, `L'explication est limitée à ${REASON_MAX} caractères.`);

  const niHash = await hashNi(env, ni);
  const r = await essayerCode(env, niHash, code);
  if (r.reponse) return r.reponse;

  const jeton = crypto.randomUUID();
  const now = Date.now();
  const [marque] = await env.DB.batch([
    env.DB.prepare(CAST_SQL.marquer).bind(jeton, niHash, r.codeHash, now, MAX_TRIES),
    env.DB.prepare(CAST_SQL.inserer).bind(crypto.randomUUID(), choice, niHash, jeton, raison),
    env.DB.prepare(CAST_SQL.nettoyer).bind(niHash, jeton)
  ]);

  if (marque.meta.changes !== 1) return erreur(409, MSG_DEJA_VOTE);
  return json({ ok: true });
}
