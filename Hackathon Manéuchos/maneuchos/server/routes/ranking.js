// routes/ranking.js
// GET /api/ranking — Top 10 usuários mais pontuados para o leaderboard

const express        = require("express");
const db             = require("../db/database");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();
router.use(authMiddleware);

// ─── GET /api/ranking ─────────────────────────────────────────────────────
// Junta users + scores e retorna Top 10 ordenado por pontos DESC
router.get("/", (req, res) => {
  const top10 = db.prepare(`
    SELECT
      u.id,
      u.email,
      s.points,
      s.updated_at,
      RANK() OVER (ORDER BY s.points DESC) AS position
    FROM scores s
    JOIN users u ON u.id = s.user_id
    WHERE s.points > 0
    ORDER BY s.points DESC
    LIMIT 10
  `).all();

  // Oculta email completo — mostra só nome@... por privacidade
  const masked = top10.map(row => ({
    position:   row.position,
    username:   row.email.split("@")[0],
    points:     row.points,
    updated_at: row.updated_at,
    is_me:      row.id === req.userId,
  }));

  // Posição do próprio usuário (mesmo fora do top 10)
  const me = db.prepare(`
    SELECT
      s.points,
      (SELECT COUNT(*) FROM scores s2 WHERE s2.points > s.points) + 1 AS position
    FROM scores s WHERE s.user_id = ?
  `).get(req.userId);

  return res.json({
    leaderboard: masked,
    my_position: me ? { position: me.position, points: me.points } : null,
  });
});

module.exports = router;
