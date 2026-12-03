# Decks held back from publication

Source kept in the repository but outside `src/routes`, so the build does not
include it and nothing reaches pol2000.com.

- `seance-13/`: séance 13, « Les biais » (3 Dec 2026). Held back at the
  instructor's request on 2 Dec 2026. To publish: `git mv deck/brouillons/seance-13
  deck/src/routes/slides/seance-13`, `git mv deck/brouillons/img/s13-* deck/static/img/`,
  add `deck: 'slides/seance-13/'` to séance 13 in `src/lib/data/cours.js`, then
  build, export, check and push with the instructor's go-ahead.

- `seance-13-causalite.svelte.txt`: the « causalité » block of séance 13 (the
  experiments: fundamental problem, Gerber-Green-Larimer, power), taken out
  on 2 Dec 2026. The instructor's phrase to restore it: « add the causality
  bit again ». Instructions at the top of the file.
