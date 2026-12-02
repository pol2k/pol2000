# Decks held back from publication

Source kept in the repository but outside `src/routes`, so the build does not
include it and nothing reaches pol2000.com.

- `seance-13/`: séance 13, « Les biais » (3 Dec 2026). Held back at the
  instructor's request on 2 Dec 2026. To publish: `git mv deck/brouillons/seance-13
  deck/src/routes/slides/seance-13`, `git mv deck/brouillons/img/s13-* deck/static/img/`,
  add `deck: 'slides/seance-13/'` to séance 13 in `src/lib/data/cours.js`, then
  build, export, check and push with the instructor's go-ahead.
