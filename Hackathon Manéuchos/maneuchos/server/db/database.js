// database.js — Conexão SQLite com inicialização automática do schema

const Database = require("better-sqlite3");
const path     = require("path");
const fs       = require("fs");

const DB_PATH     = path.join(__dirname, "maneuchos.db");
const SCHEMA_PATH = path.join(__dirname, "schema.sql");

const db = new Database(DB_PATH);

// Performance
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// Inicializa schema se ainda não existir
const schema = fs.readFileSync(SCHEMA_PATH, "utf8");
db.exec(schema);

module.exports = db;
