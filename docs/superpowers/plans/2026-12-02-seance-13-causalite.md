# Séance 13 (causalité) Implementation Plan

> **For agentic workers:** executed natively in the session (class is the next day). Steps use checkbox syntax.

**Goal:** Replace the séance 13 deck with "the fundamental problem of causal inference, and how to get around it", plus calendar sync and an instructor prep sheet.

**Architecture:** One SvelteKit route (`deck/src/routes/slides/seance-13/+page.svelte`) built from existing deck components and a few new `C13*` SVG visuals. Every computed number comes from an R script that writes a data module; book figures are hard-coded only as cited figures with page numbers.

**Tech Stack:** SvelteKit/Svelte 5 deck engine, R (`Rscript`), `outils/verifier.sh` (build, export, overflow check, screenshots).

**Spec:** `docs/superpowers/specs/2026-12-02-seance-13-causalite-design.md`

## Global Constraints

- Student-facing text in Québec French; U+202F before `? : ! ;` in markup only, never in `<style>`/`<script>`.
- No formulas, no notation; one idea per slide; no slogan lines.
- Fictitious data captioned as fictitious; drawings deterministic (no `Math.random`).
- `const TOTAL` equals the number of rendered `<Slide>`s.
- No overflow at 1920×1080 and 1280×720; code at normal size.
- `git add` explicit paths only (never `books/`, `h24/`, `prompt.txt`, `deck/.shot-tmp.mjs`).
- No push without the instructor's go-ahead.

## Review Focus

- A figure that grows on click overflows at its last step: `deborde.mjs` checks every click state.
- Numbers on the table, the 20-draw figure, and the R consoles must agree: all come from `seance13c.js`.
- The six names must not reuse Marie/Julie (séance 11).
- `file://` use on the instructor's laptop: relative paths only (engine already does this).
- The old séance 13 closing tile "Lecture… ch. 12… La séance 14" must disappear.

---

### Task 1: Data script

**Files:** Create `deck/outils/seance13c_data.R`, generates `deck/src/lib/data/seance13c.js`.

**Produces:** `export const SIX` (names, sans, avec, effet, vrai = 2, choix = ['Léa','Félix','Anh'], piece = ['Jade','Félix','Samuel'], estimates for choice and coin, départ = 3), `export const VINGT` (20 splits: membres, estime; moyenne), `export const R13` (console blocks `deux_mondes`, `choix`, `hasard` as `[{in,out}]`), `export const MILLE` (estimates from 1 000 coin draws on 200 people, for the histogram, plus the self-selection estimate), `export const DD` (CES 2025 winners/losers before/after, copied from `seance8.js` AVANT_APRES by import in R? No: read seance8.js values via R regex, compute the difference-in-differences).

- [ ] Run `Rscript outils/seance13c_data.R`; expected `vrai = 2`, choice estimate 5, `VINGT` mean 2, 20 rows.

### Task 2: New visuals

**Files:** Create in `deck/src/lib/deck/visuels/`: `C13Mondes.svelte` (prop `mode`: `dieu|cache|choix|piece`), `C13Vingt.svelte`, `C13Cv.svelte`, `C13Loterie.svelte`, `C13Seuil.svelte`, `C13Fixes.svelte`, `C13DoubleDiff.svelte`, `C13Echelle.svelte` (prop `ici`), `C13Recap.svelte`.

- [ ] Each uses `brancherTemps` for click states, a numbered caption line like `M11Experience`, and a grey source caption.

### Task 3: Deck page

**Files:** Rewrite `deck/src/routes/slides/seance-13/+page.svelte` following the spec outline; reuse `Session`, `M11Carrefour`, `M11Liste`, `Console`, `M13Quatre bilan`.

- [ ] `outils/verifier.sh seance-13 <indices>`; zero overflow; look at the PNGs.

### Task 4: Calendar sync

**Files:** `deck/src/lib/data/cours.js` (séances 13 and 14), `syllabus/plan-de-cours-A26.md` (rows 13–14 and the Examen 3 paragraph).

- [ ] Rebuild and export (the landing page and `/syllabus/` change).

### Task 5: Prep sheet, tracker, commit

- [ ] Write the talking points outside the repo (`~/pol2000-seance13-notes.md`).
- [ ] `bd close pol-dav`; `bd export -o .beads/issues.jsonl`; commit source, export output, and the JSONL together.
