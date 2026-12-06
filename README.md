# pol2000.com

Site du cours **POL-2000 — Méthodologie quantitative**, Université Laval,
Département de science politique. Automne 2026.

- Site : https://pol2000.com
- Plan de cours : https://pol2000.com/syllabus/
- Diapositives : https://pol2000.com/slides/

## Comment c'est fait

Le site et les diapositives sont un seul projet SvelteKit, dans `deck/`.
La construction est exportée à la racine du dépôt, que Cloudflare Pages
publie telle quelle, sans étape de construction.

```bash
cd deck
npm install          # une fois
npm run build        # → deck/build/
npm run exporter     # → index.html, syllabus/index.html, slides/, _app/, img/
```

Tout ce que le site affiche sur l'offre (séances, évaluations, équipe,
liens) vient de `deck/src/lib/data/cours.js`. Le plan de cours est écrit
une fois, dans `syllabus/plan-de-cours-A26.md`, et rendu à la construction.

Les consignes pour les agents sont dans `AGENTS.md`.

## Vote (`/vote/`)

Vote à bulletin secret des étudiant.e.s sur l'annulation de l'examen 3.
Page : `deck/src/routes/vote/` (exportée vers `vote/index.html`). Serveur :
Pages Functions dans `functions/api/vote/` (`code`, `verify`, `cast`,
`status`, `results`) et une base D1 `pol2000-vote`. Outils et tests :
`deck/outils/vote/`.

- `voters` : NI haché (HMAC-SHA256 avec `CODE_PEPPER`), courriel, `has_voted`,
  code haché, expiration, essais, quota horaire. Aucune heure de vote.
- `ballots` : un identifiant aléatoire et le choix, rien d'autre (`WITHOUT ROWID`).
- Le voteur est marqué et le bulletin inséré dans une seule transaction D1.

**Configuration Cloudflare (projet Pages `pol2000`, compte capp)**

```bash
cd deck
export CLOUDFLARE_ACCOUNT_ID=…                 # le compte capp
npx wrangler d1 create pol2000-vote          # copier l'id dans deck/outils/vote/wrangler.toml
npx wrangler d1 execute pol2000-vote -c outils/vote/wrangler.toml --remote --file outils/vote/schema.sql
```

Dans le tableau de bord, projet `pol2000` → Settings, environnement Production :

| Type | Nom | Valeur |
|---|---|---|
| D1 binding | `DB` | `pol2000-vote` |
| Secret | `CODE_PEPPER` | `openssl rand -hex 32`, gardé dans `~/Projects/pol2000-private/vote/` |
| Secret | `ADMIN_TOKEN` | `openssl rand -hex 32` |
| Secret | `CF_EMAIL_TOKEN` | jeton API avec la permission « Email Sending: Edit » |
| Variable | `CF_ACCOUNT_ID` | compte où pol2000.com est inscrit à Email Sending |
| Variable (facultatif) | `VOTE_OPENS`, `VOTE_CLOSES` | par défaut `2026-12-07T09:00:00-05:00` et `2026-12-08T18:00:00-05:00` |

Les Pages Functions n'acceptent pas la liaison `send_email` : le courriel
part par l'API REST d'Email Service. `vote@pol2000.com` exige que pol2000.com
soit inscrit à Email Sending (Compute → Email Service → Email Sending).
Les liaisons prennent effet au déploiement suivant. Les secrets peuvent aussi
se poser avec `npx wrangler pages secret put NOM --project-name pol2000`.

**Liste du cours** (le CSV et le SQL ne vont jamais dans ce dépôt)

```bash
CODE_PEPPER=… node deck/outils/vote/import-roster.mjs ~/Projects/pol2000-private/vote/liste.csv
npx wrangler d1 execute pol2000-vote -c deck/outils/vote/wrangler.toml --remote \
  --file ~/Projects/pol2000-private/vote/voters.sql
```

**Résultats complets** (à tout moment) :
`curl -H "Authorization: Bearer $ADMIN_TOKEN" https://pol2000.com/api/vote/results`

**En local et tests**

```bash
./deck/outils/vote/dev.sh                             # http://localhost:8788/vote/, codes affichés dans le terminal
node deck/outils/vote/test/vote.test.mjs             # API, D1 locale, 3 fenêtres de vote
CHROMIUM=/usr/sbin/google-chrome-stable node deck/outils/vote/test/page.test.mjs   # la page dans un navigateur
```
