CREATE TABLE comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  goal TEXT NOT NULL,
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 2000),
  source_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'published', 'rejected')),
  created_at TEXT NOT NULL,
  reviewed_at TEXT,
  rate_key TEXT
);

CREATE INDEX comments_publication ON comments (goal, status, id DESC);
CREATE INDEX comments_moderation ON comments (status, id DESC);
CREATE INDEX comments_rate_key ON comments (rate_key) WHERE rate_key IS NOT NULL;
CREATE INDEX comments_rate_expiry ON comments (created_at) WHERE rate_key IS NOT NULL;
