-- ============================================================
-- VETERAN BENEFITS — Database Schema (sql.js / SQLite compatible)
-- ============================================================

CREATE TABLE IF NOT EXISTS schemes (
    id              TEXT PRIMARY KEY,
    name            TEXT NOT NULL,
    category        TEXT NOT NULL,
    authority       TEXT,
    description     TEXT NOT NULL,
    amount_info     TEXT,
    governing_rule  TEXT,
    application_url TEXT,
    is_active       INTEGER DEFAULT 1,
    created_at      TEXT,
    updated_at      TEXT
);

CREATE TABLE IF NOT EXISTS eligibility_rules (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    scheme_id       TEXT NOT NULL,
    rule_key        TEXT NOT NULL,
    rule_operator   TEXT NOT NULL,
    rule_value      TEXT NOT NULL,
    UNIQUE(scheme_id, rule_key)
);

CREATE TABLE IF NOT EXISTS required_documents (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    scheme_id    TEXT NOT NULL,
    doc_order    INTEGER NOT NULL,
    document     TEXT NOT NULL,
    is_mandatory INTEGER DEFAULT 1,
    note         TEXT
);

CREATE TABLE IF NOT EXISTS veteran_profiles (
    id                   INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id           TEXT NOT NULL UNIQUE,
    branch               TEXT,
    rank_category        TEXT,
    service_years        TEXT,
    discharge_type       TEXT,
    gallantry_award      TEXT DEFAULT 'none',
    pension_status       TEXT,
    disability_status    TEXT DEFAULT 'none',
    disability_pct       TEXT DEFAULT '0',
    is_kia               INTEGER DEFAULT 0,
    is_ww2               INTEGER DEFAULT 0,
    is_training_disabled INTEGER DEFAULT 0,
    needs_attendant      INTEGER DEFAULT 0,
    age_range            TEXT,
    housing_need         INTEGER DEFAULT 0,
    employment_seeking   INTEGER DEFAULT 0,
    has_spouse           INTEGER DEFAULT 0,
    has_children         INTEGER DEFAULT 0,
    has_disabled_child   INTEGER DEFAULT 0,
    is_widow             INTEGER DEFAULT 0,
    submitted_at         TEXT,
    ip_hash              TEXT
);

CREATE TABLE IF NOT EXISTS eligibility_results (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id  TEXT NOT NULL,
    scheme_id   TEXT NOT NULL,
    is_eligible INTEGER NOT NULL DEFAULT 1,
    matched_at  TEXT,
    UNIQUE(session_id, scheme_id)
);

CREATE TABLE IF NOT EXISTS analytics (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    event_type  TEXT NOT NULL,
    session_id  TEXT,
    scheme_id   TEXT,
    payload     TEXT,
    created_at  TEXT
);

CREATE INDEX IF NOT EXISTS idx_docs_scheme     ON required_documents(scheme_id);
CREATE INDEX IF NOT EXISTS idx_results_session ON eligibility_results(session_id);
CREATE INDEX IF NOT EXISTS idx_profiles_session ON veteran_profiles(session_id);
