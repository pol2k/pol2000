-- Adds the optional « why non » text to an existing pol2000-vote database (run once).
--   npx wrangler d1 execute pol2000-vote -c deck/outils/vote/wrangler.toml --remote --file deck/outils/vote/migrate-001-reason.sql
ALTER TABLE ballots ADD COLUMN reason TEXT;
