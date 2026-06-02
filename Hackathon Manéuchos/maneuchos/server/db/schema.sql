-- MANEUCHOS — Schema do Banco de Dados

CREATE TABLE IF NOT EXISTS users (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  email      TEXT    NOT NULL UNIQUE,
  password   TEXT    NOT NULL,            -- bcrypt hash
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS limits (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id             INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  domain              TEXT    NOT NULL,
  limit_minutes       INTEGER,            -- NULL = bloqueio permanente
  permanent           INTEGER DEFAULT 0, -- 1 = bloqueio permanente
  edit_window_start   TEXT    DEFAULT '07:00',
  edit_window_end     TEXT    DEFAULT '07:30',
  created_at          DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, domain)
);

CREATE TABLE IF NOT EXISTS sessions (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  domain        TEXT    NOT NULL,
  started_at    DATETIME NOT NULL,
  ended_at      DATETIME,
  total_seconds INTEGER DEFAULT 0,
  date          TEXT    NOT NULL          -- YYYY-MM-DD para agrupar por dia
);

CREATE TABLE IF NOT EXISTS scores (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  points     INTEGER DEFAULT 0,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id)
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_date ON sessions(user_id, date);
CREATE INDEX IF NOT EXISTS idx_limits_user        ON limits(user_id);
CREATE INDEX IF NOT EXISTS idx_scores_points      ON scores(points DESC);
