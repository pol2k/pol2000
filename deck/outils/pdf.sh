#!/usr/bin/env bash
# Les PDF des diapositives : une page par diapo, à son dernier temps.
# Écrit static/pdf/pol2000-seance-N.pdf pour chaque deck publié dans
# src/lib/data/cours.js. Le site les relie par le bouton « PDF ».
#
# Usage (depuis deck/, après npm run build) :
#   ./outils/pdf.sh            tous les decks publiés
#   ./outils/pdf.sh 13 11      seulement ces séances
# Sert deck/build sur un port libre le temps des photos.
# CHROMIUM=/chemin pour le navigateur du système. Demande ImageMagick (magick).
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
[ -d build/slides ] || { echo "build absent — lancer npm run build" >&2; exit 1; }

if [ $# -gt 0 ]; then SEANCES="$*"; else
  SEANCES=$(grep -o "deck: 'slides/seance-[0-9]*/'" src/lib/data/cours.js | grep -o '[0-9]*' | tr '\n' ' ')
fi

PORT=8765
python3 -m http.server "$PORT" --bind 127.0.0.1 --directory build >/dev/null 2>&1 &
SERVEUR=$!
trap 'kill $SERVEUR' EXIT
sleep 1
mkdir -p static/pdf
TMP=$(mktemp -d)
for n in $SEANCES; do
  node outils/pdf.mjs "http://127.0.0.1:$PORT/slides/seance-$n/" "$TMP/$n"
  magick -density 144 "$TMP/$n"/*.jpg -quality 82 -compress jpeg "static/pdf/pol2000-seance-$n.pdf"
  echo "static/pdf/pol2000-seance-$n.pdf · $(du -h "static/pdf/pol2000-seance-$n.pdf" | cut -f1)"
done
rm -rf "$TMP"
