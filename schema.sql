CREATE TABLE IF NOT EXISTS entries (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  date       TEXT NOT NULL,
  country    TEXT NOT NULL CHECK(country IN ('CA', 'US')),
  source     TEXT NOT NULL CHECK(source IN ('geofence', 'daily', 'manual', 'import')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(date, country)
);
