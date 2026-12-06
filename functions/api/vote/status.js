// GET /api/vote/status  → public. Live count at all times (his decision,
// 2026-12-05): participation, oui, non, not voted, and both readings of
// unanimity. Never anything about who voted what.
import { json, erreur, fenetre, compter, CONTACT } from './_lib.js';

export async function onRequestGet({ env }) {
  const f = fenetre(env);
  if (!f.valide) return erreur(500, `Le vote est mal configuré. Écrivez à ${CONTACT}.`);
  const c = await compter(env);
  const base = { ok: true, phase: f.phase, opens: f.opens, closes: f.closes, roster: c.roster, voted: c.voted };
  // Résultats en direct (sa décision, 2026-12-05): le décompte est public pendant le vote.
  return json({
    ...base,
    oui: c.oui,
    non: c.non,
    not_voted: c.not_voted,
    unanimous_of_votes_cast: c.unanimous_of_votes_cast,
    unanimous_of_roster: c.unanimous_of_roster
  });
}
