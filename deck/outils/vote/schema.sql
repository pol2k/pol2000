-- D1 schema for the POL-2000 student vote (database: pol2000-vote).
--   npx wrangler d1 execute pol2000-vote --remote --file deck/outils/vote/schema.sql
-- Safe to re-run: it never drops data.

-- One row per student on the roster. No name, no NI in clear, no voting time.
CREATE TABLE IF NOT EXISTS voters (
  ni_hash          TEXT PRIMARY KEY,           -- HMAC-SHA256(CODE_PEPPER, 'ni:' || NI)
  email            TEXT NOT NULL,              -- roster address the code is sent to
  has_voted        INTEGER NOT NULL DEFAULT 0, -- 0/1, deliberately without a timestamp
  code_hash        TEXT,                       -- HMAC of the current one-time code
  code_expires     INTEGER,                    -- epoch ms
  code_tries       INTEGER NOT NULL DEFAULT 0, -- attempts on the current code
  rl_window_start  INTEGER,                    -- start of the hourly code quota (epoch ms)
  rl_count         INTEGER NOT NULL DEFAULT 0, -- codes sent in that window
  cast_token       TEXT                        -- set and cleared inside the cast transaction
);

-- One row per ballot: a random id, the choice and, for a « non », the optional
-- reason the student typed. No voter reference, no time.
-- WITHOUT ROWID: rows are stored by the random id, not in insertion order.
-- An existing database gets the reason column from migrate-001-reason.sql.
CREATE TABLE IF NOT EXISTS ballots (
  id      TEXT PRIMARY KEY,
  choice  TEXT NOT NULL CHECK (choice IN ('oui', 'non')),
  reason  TEXT
) WITHOUT ROWID;
