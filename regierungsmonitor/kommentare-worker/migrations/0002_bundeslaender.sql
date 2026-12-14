ALTER TABLE comments ADD COLUMN country TEXT NOT NULL DEFAULT 'mv' CHECK (country IN ('mv', 'st'));

CREATE INDEX comments_country_moderation ON comments (country, status, id DESC);
