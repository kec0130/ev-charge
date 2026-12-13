CREATE TABLE IF NOT EXISTS publication (
  slot TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  publish_at INTEGER NOT NULL,
  approval INTEGER NOT NULL CHECK (approval = 1),
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  keywords TEXT NOT NULL,
  minutes INTEGER NOT NULL CHECK (minutes BETWEEN 1 AND 90),
  cover_credit TEXT NOT NULL,
  cover_source TEXT NOT NULL,
  cover_license TEXT NOT NULL,
  body TEXT NOT NULL CHECK (json_valid(body))
);
CREATE INDEX IF NOT EXISTS publication_by_time ON publication (publish_at DESC, slug);
CREATE TABLE IF NOT EXISTS publication_media (
  slug TEXT NOT NULL REFERENCES publication(slug),
  filename TEXT NOT NULL,
  object_key TEXT NOT NULL,
  PRIMARY KEY (slug, filename)
);
