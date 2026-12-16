-- The leaderboard's only table: one row per callsign on each board, with its best score.
-- board 0 is Endless, and 1 to 7 are the Spark Runs courses (src/data/races.ts, in order).
-- adj and noun are places in the word lists (src/data/callsigns.ts, 24 words each),
-- score is the best score there (a quicker race is a higher score: see src/rules.ts),
-- day is the UTC date it was set ("2026-12-06").
-- Nothing else is ever stored: no names, no internet addresses, no times of day.
-- (If the word lists or the races ever grow, a new migration must widen the checks.)
CREATE TABLE scores (
  board INTEGER NOT NULL CHECK (board >= 0 AND board < 8),
  adj INTEGER NOT NULL CHECK (adj >= 0 AND adj < 24),
  noun INTEGER NOT NULL CHECK (noun >= 0 AND noun < 24),
  score INTEGER NOT NULL CHECK (score >= 1 AND score <= 999999),
  day TEXT NOT NULL CHECK (length(day) = 10),
  PRIMARY KEY (board, adj, noun)
);

-- So "the top 20" of a board is quick.
CREATE INDEX scores_by_score ON scores (board, score DESC);
