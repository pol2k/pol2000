// POST /api/vote/code  { ni }  → emails a one-time code to the roster address.
import {
  json, erreur, lireJson, lireNi, refuserHorsFenetre, hashNi, hashCode, nouveauCode,
  trouverVotant, emettreCode, minutesAvantNouveauCode, envoyerCode, masquer,
  MSG_NI_INCONNU, MSG_NI_FORMAT, MSG_DEJA_VOTE, CONTACT
} from './_lib.js';

export async function onRequestPost({ request, env }) {
  const ferme = refuserHorsFenetre(env);
  if (ferme) return ferme;

  const body = await lireJson(request);
  if (!body) return erreur(415, 'Requête invalide.');
  const ni = lireNi(body);
  if (!ni) return erreur(400, MSG_NI_FORMAT);

  const niHash = await hashNi(env, ni);
  const v = await trouverVotant(env, niHash);
  if (!v) return erreur(404, MSG_NI_INCONNU);
  if (v.has_voted) return erreur(409, MSG_DEJA_VOTE);

  const code = nouveauCode();
  const permis = await emettreCode(env, niHash, await hashCode(env, niHash, code));
  if (!permis) {
    const apres = await trouverVotant(env, niHash);
    if (apres?.has_voted) return erreur(409, MSG_DEJA_VOTE);
    const m = minutesAvantNouveauCode(apres);
    return erreur(429, `Vous avez demandé trois codes dans la dernière heure. Réessayez dans ${m} minute${m > 1 ? 's' : ''}.`);
  }

  const url = new URL('/vote/', request.url).toString();
  let envoi;
  try {
    envoi = await envoyerCode(env, v.email, code, url);
  } catch (e) {
    console.error('[vote] email send threw', e?.code ?? '', e?.name ?? '');
    envoi = { ok: false };
  }
  if (!envoi.ok) {
    return erreur(502, `L'envoi du courriel a échoué. Réessayez dans quelques minutes ou écrivez à ${CONTACT}.`);
  }
  return json({ ok: true, courriel: masquer(v.email), minutes: 15 });
}
