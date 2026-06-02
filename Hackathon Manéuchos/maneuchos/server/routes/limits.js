// routes/limits.js
// GET    /api/limits          — Lista limites do usuário (usado pela extensão)
// POST   /api/limits          — Cadastra novo limite por domínio
// PUT    /api/limits/:domain  — Edita limite (respeita janela de edição)
// DELETE /api/limits/:domain  — Remove limite (respeita janela de edição)

const express        = require("express");
const db             = require("../db/database");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();
router.use(authMiddleware);

// Verifica se agora está dentro da janela de edição definida pelo usuário
function withinEditWindow(start, end) {
  const now = new Date();
  const cur = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
  return cur >= start && cur <= end;
}

// ─── GET /api/limits ──────────────────────────────────────────────────────
// Extensão do navegador consome essa rota para saber o que monitorar/bloquear
router.get("/", (req, res) => {
  const limits = db
    .prepare("SELECT domain, limit_minutes, permanent FROM limits WHERE user_id = ?")
    .all(req.userId);
  return res.json(limits);
});

// ─── POST /api/limits ─────────────────────────────────────────────────────
router.post("/", (req, res) => {
  const { domain, limit_minutes, permanent = false, edit_window_start, edit_window_end } = req.body;

  if (!domain) return res.status(400).json({ error: "Domínio obrigatório." });
  if (!permanent && !limit_minutes) {
    return res.status(400).json({ error: "Informe limit_minutes ou defina permanent como true." });
  }

  const exists = db
    .prepare("SELECT id FROM limits WHERE user_id = ? AND domain = ?")
    .get(req.userId, domain);
  if (exists) return res.status(409).json({ error: "Limite para esse domínio já existe." });

  db.prepare(`
    INSERT INTO limits (user_id, domain, limit_minutes, permanent, edit_window_start, edit_window_end)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    req.userId,
    domain,
    permanent ? null : limit_minutes,
    permanent ? 1 : 0,
    edit_window_start || "07:00",
    edit_window_end   || "07:30",
  );

  return res.status(201).json({ message: "Limite criado com sucesso." });
});

// ─── PUT /api/limits/:domain ──────────────────────────────────────────────
router.put("/:domain", (req, res) => {
  const { domain } = req.params;
  const { limit_minutes, permanent } = req.body;

  const limit = db
    .prepare("SELECT * FROM limits WHERE user_id = ? AND domain = ?")
    .get(req.userId, domain);
  if (!limit) return res.status(404).json({ error: "Limite não encontrado." });

  if (!withinEditWindow(limit.edit_window_start, limit.edit_window_end)) {
    return res.status(403).json({
      error: `Edição só permitida entre ${limit.edit_window_start} e ${limit.edit_window_end}.`,
    });
  }

  db.prepare(`
    UPDATE limits SET limit_minutes = ?, permanent = ? WHERE user_id = ? AND domain = ?
  `).run(permanent ? null : limit_minutes, permanent ? 1 : 0, req.userId, domain);

  return res.json({ message: "Limite atualizado." });
});

// ─── DELETE /api/limits/:domain ───────────────────────────────────────────
router.delete("/:domain", (req, res) => {
  const { domain } = req.params;

  const limit = db
    .prepare("SELECT * FROM limits WHERE user_id = ? AND domain = ?")
    .get(req.userId, domain);
  if (!limit) return res.status(404).json({ error: "Limite não encontrado." });

  if (!withinEditWindow(limit.edit_window_start, limit.edit_window_end)) {
    return res.status(403).json({
      error: `Exclusão só permitida entre ${limit.edit_window_start} e ${limit.edit_window_end}.`,
    });
  }

  db.prepare("DELETE FROM limits WHERE user_id = ? AND domain = ?").run(req.userId, domain);
  return res.json({ message: "Limite removido." });
});

module.exports = router;
