-- Adds 'Closed' (posting expired or closed before any reply) to the allowed
-- statuses. SQLite cannot change a CHECK constraint in place, so the table is
-- rebuilt and every row copied across. Run once:
--   npx wrangler d1 migrations apply portfolio-applications --remote
CREATE TABLE applications_new (
  id          TEXT PRIMARY KEY,
  applied_at  TEXT NOT NULL,              -- YYYY-MM-DD
  company     TEXT NOT NULL,
  role        TEXT NOT NULL,
  platform    TEXT NOT NULL DEFAULT '',
  location    TEXT NOT NULL DEFAULT '',
  work_type   TEXT NOT NULL DEFAULT '',   -- Onsite | Hybrid | Remote
  seniority   TEXT NOT NULL DEFAULT '',
  source_url  TEXT NOT NULL DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'Applied'
              CHECK (status IN ('Applied', 'Viewed', 'Assessment', 'Interview', 'Offer', 'Rejected', 'Ghosted', 'Closed')),
  last_update TEXT NOT NULL,              -- YYYY-MM-DD
  notes       TEXT NOT NULL DEFAULT ''
);

INSERT INTO applications_new (id, applied_at, company, role, platform, location, work_type, seniority, source_url, status, last_update, notes)
  SELECT id, applied_at, company, role, platform, location, work_type, seniority, source_url, status, last_update, notes FROM applications;

DROP TABLE applications;
ALTER TABLE applications_new RENAME TO applications;
CREATE INDEX IF NOT EXISTS idx_applications_applied_at ON applications (applied_at);
