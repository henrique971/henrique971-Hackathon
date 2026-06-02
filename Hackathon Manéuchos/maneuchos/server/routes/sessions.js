// routes/sessions.js
// POST /api/sessions/start  — Inicia uma sessão de uso em um domínio
// POST /api/sessions/end    — Encerra a sessão e salva tempo total
// GET  /api/sessions        — Busca sessões para relatórios (filtro por data e domínio)

const express        = require("express");
const db             = require("../db/database");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();
router.use(authMiddleware);

// ─── POST /api/sessions/start ─────────────────────────────────────────────
// Chamado pela extensão quando o usuário abre um site monitorado
router.post("/start", (req, res) => {
  const { domain } = req.body;
  if (!domain) return res.status(400).json({ error: "Domínio obrigatório." });

  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  // Encerra qualquer sessão aberta do mesmo domínio antes de abrir nova
  const open = db
    .prepare("SELECT id, started_at FROM sessions WHERE user_id = ? AND domain = ? AND ended_at IS NULL")
    .get(req.userId, domain);

  if (open) {
    const totalSeconds = Math.round((Date.now() - new Date(open.started_at).getTime()) / 1000);
    db.prepare("UPDATE sessions SET ended_at = datetime('now'), total_seconds = ? WHERE id = ?")
      .run(totalSeconds, open.id);
  }

  const result = db.prepare(
    "INSERT INTO sessions (user_id, domain, started_at, date) VALUES (?, ?, datetime('now'), ?)"
  ).run(req.userId, domain, today);

  return res.status(201).json({ session_id: result.lastInsertRowid, started_at: new Date().toISOString() });
});

// ─── POST /api/sessions/end ───────────────────────────────────────────────
// Chamado pela extensão quando o usuário fecha/sai do site
router.post("/end", (req, res) => {
  const { domain } = req.body;
  if (!domain) return res.status(400).json({ error: "Domínio obrigatório." });

  const open = db
    .prepare("SELECT id, started_at FROM sessions WHERE user_id = ? AND domain = ? AND ended_at IS NULL")
    .get(req.userId, domain);

  if (!open) return res.status(404).json({ error: "Nenhuma sessão aberta para esse domínio." });

  const totalSeconds = Math.round((Date.now() - new Date(open.started_at).getTime()) / 1000);

  db.prepare("UPDATE sessions SET ended_at = datetime('now'), total_seconds = ? WHERE id = ?")
    .run(totalSeconds, open.id);

  return res.json({
    session_id:    open.id,
    total_seconds: totalSeconds,
    total_minutes: Math.round(totalSeconds / 60),
  });
});

// ─── GET /api/sessions ────────────────────────────────────────────────────
// Relatórios: filtra por ?date=YYYY-MM-DD e/ou ?domain=instagram.com
// Retorna sessões agrupadas com total por domínio no período
router.get("/", (req, res) => {
  const { date, domain, from, to } = req.query;

  let query = "SELECT * FROM sessions WHERE user_id = ? AND ended_at IS NOT NULL";
  const params = [req.userId];

  if (date)   { query += " AND date = ?";          params.push(date); }
  if (from)   { query += " AND date >= ?";         params.push(from); }
  if (to)     { query += " AND date <= ?";         params.push(to); }
  if (domain) { query += " AND domain = ?";        params.push(domain); }

  query += " ORDER BY started_at DESC";

  const sessions = db.prepare(query).all(...params);

  // Agrupamento por domínio para relatório
  const summary = {};
  sessions.forEach(s => {
    if (!summary[s.domain]) summary[s.domain] = { domain: s.domain, total_seconds: 0, session_count: 0 };
    summary[s.domain].total_seconds += s.total_seconds;
    summary[s.domain].session_count += 1;
  });

  return res.json({
    sessions,
    summary: Object.values(summary).map(s => ({
      ...s,
      total_minutes: Math.round(s.total_seconds / 60),
    })),
  });
});

// ─── GET /api/sessions/today ──────────────────────────────────────────────
// Atalho para a extensão verificar uso do dia atual por domínio
router.get("/today", (req, res) => {
  const today = new Date().toISOString().slice(0, 10);

  const rows = db.prepare(`
    SELECT domain, SUM(total_seconds) as total_seconds
    FROM sessions
    WHERE user_id = ? AND date = ? AND ended_at IS NOT NULL
    GROUP BY domain
  `).all(req.userId, today);

  const result = rows.map(r => ({
    domain:        r.domain,
    total_seconds: r.total_seconds,
    total_minutes: Math.round(r.total_seconds / 60),
  }));

  return res.json(result);
});

module.exports = router;
