#!/usr/bin/env bash
# Run the published site and the vote API locally, with a local D1 and the
# fake 5-student roster. Codes are printed in this terminal instead of emailed.
#
#   ./deck/outils/vote/dev.sh            → http://localhost:8788/vote/
#   PORT=8790 VOTE_OPENS=… VOTE_CLOSES=… ./deck/outils/vote/dev.sh
#
# Run `npm run build && npm run exporter` in deck/ first so vote/index.html exists.
set -euo pipefail
ICI="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RACINE="$(cd "$ICI/../../.." && pwd)"
W="$RACINE/deck/node_modules/.bin/wrangler"
ETAT="${ETAT:-/tmp/pol2000-vote-dev}"
PEPPER="dev-pepper-not-secret-0123456789"
DBID="$(sed -n 's/^database_id = "\(.*\)"/\1/p' "$ICI/wrangler.toml")"

if [ ! -d "$ETAT" ]; then
  echo "base locale neuve: $ETAT"
  "$W" d1 execute pol2000-vote -c "$ICI/wrangler.toml" --local --persist-to "$ETAT" --file "$ICI/schema.sql" >/dev/null
  SQL="$(mktemp -d)/voters.sql"
  CODE_PEPPER="$PEPPER" node "$ICI/import-roster.mjs" "$ICI/test/roster-fictif.csv" "$SQL" --domain example.com
  "$W" d1 execute pol2000-vote -c "$ICI/wrangler.toml" --local --persist-to "$ETAT" --file "$SQL" >/dev/null
fi

cd "$RACINE"
exec "$W" pages dev . --port "${PORT:-8788}" --persist-to "$ETAT" \
  --compatibility-date 2026-12-01 \
  --d1 "DB=$DBID" \
  --binding "CODE_PEPPER=$PEPPER" \
  --binding DEV_LOG_CODES=1 \
  --binding ADMIN_TOKEN=dev-admin-token-0123456789 \
  --binding "VOTE_OPENS=${VOTE_OPENS:-2026-01-01T00:00:00-05:00}" \
  --binding "VOTE_CLOSES=${VOTE_CLOSES:-2027-01-01T00:00:00-05:00}"
