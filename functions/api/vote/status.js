// GET /api/vote/status  → public. While the vote is open (or not yet open):
// participation only. After it closes: the full count and both readings of
// unanimity.
import { json, erreur, fenetre, compter, CONTACT } from './_lib.js';

export async function onRequestGet({ env }) {
  const f = fenetre(env);
  if (!f.valide) return erreur(500, `Le vote est mal configuré. Écrivez à ${CONTACT}.`);
  const c = await compter(env);
  const base = { ok: true, phase: f.phase, opens: f.opens, closes: f.closes, roster: c.roster, voted: c.voted };
  if (f.phase !== 'closed') return json(base);
  return json({
    ...base,
    oui: c.oui,
    non: c.non,
    not_voted: c.not_voted,
    unanimous_of_votes_cast: c.unanimous_of_votes_cast,
    unanimous_of_roster: c.unanimous_of_roster
  });
}
