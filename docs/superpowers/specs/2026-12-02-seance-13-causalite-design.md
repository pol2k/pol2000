# Séance 13 — the fundamental problem of causal inference, and how to get around it

Date: 2 December 2026 · class: Thursday 3 December 2026, 15:30–18:20 · issue `pol-dav`

## Intent

Séance 13 is the last class that teaches anything new. 10 December is the
recap followed by Examen 3, with no new material. The instructor wants this
class to cover the fundamental problem of causal inference properly (it got
two slides in séance 11 because the strike postponed séance 10), then the
toolbox researchers use to get around it, **at a surface level**: one idea
per method, a drawing, one example from the book, and what you have to be
willing to believe. The instructor is not a causal-inference specialist and
must be able to teach every slide from Arel-Bundock (2021) alone.

## Goals, non-goals, anti-goals

- Goal: students leave knowing (1) why the individual effect cannot be
  observed, (2) why comparing averages works only if the groups are
  comparable, (3) why chance makes them comparable, (4) the gist of four
  designs used when chance is not available, and (5) where their own final
  paper sits (regression with controls).
- Non-goals: instrumental variables (hardest to explain correctly at
  surface level, dropped by the instructor), SUTVA, any notation, any
  derivation.
- Anti-goals: formulas; detail the instructor cannot defend; slogan lines;
  any number typed by hand that R could produce.
- The agent demo is undecided and is **not** part of this deck. If it
  happens, it reuses the instructor's existing website slides.

## Approaches considered

- A. Vincent's aspirin table (ch. 7, table 7.1), exact numbers. Faithful to
  the textbook, but medical.
- B. A political running example (university → interest in politics),
  continuing séance 11. Fictitious numbers, captioned.
- C. Both.

Chosen: **B**, with a reference to table 7.1. Six **new** names, so that
séance 11's Marie (7 with university) and Julie (4 without) are not
contradicted.

## Running example (fictitious, labelled as such)

Interest in politics, 0 to 10. Without university / with university:

| | Jade | Félix | Karim | Léa | Samuel | Anh |
|---|---|---|---|---|---|---|
| without | 3 | 6 | 2 | 7 | 4 | 5 |
| with | 6 | 8 | 3 | 8 | 6 | 8 |

The true average effect is +2. Under self-selection, the three most
interested before university (Léa, Félix, Anh) choose university, giving 8
vs 3, a gap of 5 = 2 (effect) + 3 (starting difference). Coin split shown:
Jade, Félix and Samuel are treated. All 20 ways of splitting into 3/3
average to exactly 2. Every number is produced by
`outils/seance13c_data.R` → `src/lib/data/seance13c.js`.

## Slide outline (about 35 slides)

Opening: title · Session · today (three parts).

1. **The fundamental problem** (Arel-Bundock ch. 7): back to Marie
   (`M11Carrefour`) · if we could see both worlds (the table, with
   effects, average +2) · reality: half the cells are hidden, the
   individual effect is unknowable · the definition plus three examples
   from the book · Vincent's vocabulary (potential outcomes, individual
   effect, average effect, treatment/control groups) · comparing averages
   when people choose (8 − 3 = 5, not 2).
2. **The random experiment** (ch. 12): the coin on the same six people ·
   the 20 possible draws (average 2; self-selection 5 sits outside) · R:
   the two worlds, each person chooses, heads or tails (10 000 simulated
   people) · Bertrand and Mullainathan (2004), callback to séance 5 · why
   we cannot always randomize.
3. Pause.
4. **When we cannot flip a coin** (ch. 13, 15). Each method gets an idea
   slide and an example slide:
   - natural experiment: chance did it for us · Bhavnani (2009), Mumbai
     quotas, 3.7 % vs 21.6 % (book p. 204–205);
   - regression discontinuity: narrow winners vs narrow losers (fictitious
     illustration) · Fisman, Schulz and Vig (2014) in words (p. 207–208);
   - fixed effects: compare each unit with itself, the Brome-Missisquoi
     table (p. 226) · Sevi, Arel-Bundock and Blais (2019): −8.4 → −3.2 →
     −1.6 → −0.5 (p. 227–229), callback to séance 5;
   - difference-in-differences: two groups, before/after, common trend ·
     CES 2025 winners and losers from séance 8 (`AVANT_APRES`): +0.037 vs
     −0.032, double difference ≈ 0.07.
   - Recap table: method · the idea · what you have to believe.
   - Ladder of credibility, and where the final paper sits.
   - The four biases, already seen (`M13Quatre bilan`).
5. Closing: four questions for the final paper's limitations (from the old
   séance 13) · before next class (Examen 3, final paper, Datacamp) ·
   Merci.

Book figures are shown as cited figures with page numbers, never in
`Console`.

## Calendar changes (syllabus wins, so both change together)

- `cours.js` séance 13: new title and summary. Séance 14: recap, then
  Examen 3.
- `syllabus/plan-de-cours-A26.md` rows 13 and 14, plus the Examen 3
  paragraph that mentions "la matière sur les expériences". The PDF is
  rebuilt later (`pol-u2z.8`).

## Instructor prep sheet

Talking points, kept outside the public repo: for each section, what to
say in three sentences, the likely student questions with a simple answer,
and the book page.

## Left to the builder

Visual design of the new figures, following deck conventions (Plex Mono,
paper/ink, red accent, 2 px rules, click states via `brancherTemps`,
deterministic drawings).

## Revision, same day (pol-0rs)

The instructor could not teach the first version: even part 1 was not clear
to them, and the quasi-experimental methods are not among the course's
objectives (syllabus, third part: fundamental problem, controls, DAGs,
biases). New plan, 29 slides:

1. The fundamental problem, slowly: Marie, the six-person table (both
   worlds, one world, choosing gives 5, a coin gives 2, the 20 draws), then
   "controlling vs randomizing" (what regression with controls can and cannot
   equalize), then the whole idea in six sentences.
2. One real experiment: Gerber, Green and Larimer (2008), APSR, Michigan
   August 2006 primary, 180 002 households; turnout 29.7 % (no letter) to
   37.8 % (neighbours letter), +8.1 points. The instructor's own survey
   experiment was dropped: it tests a measurement method, not a political
   cause.
3. Statistical power: 40 simulated small studies (9 % power each; 3 of 40
   significant, exaggerated to 1.5 vs a true 0.4; pooled, 0.37), then
   Arel-Bundock, Briggs, Doucouliagos, Mendoza Aviña and Stanley (JOP 2025;
   I4R DP 6, 2022): 16 649 tests, median power about 10 %, 1 in 10 tests at
   80 %, methodologists guessed 43 %. Tone set by the instructor: everyone
   does what they can with their data, and the discipline progresses on
   average.
4. The final paper: an association, not a cause; four questions for the
   limits; workshop cleaning a variable by hand (done live in Positron).

Discontinuity, fixed effects, difference-in-differences, the ladder and the
bias recap were removed.
