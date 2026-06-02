// jobs/scoringJob.js
// Roda automaticamente todo dia às 23:59 via node-cron
// Calcula metas cumpridas e atualiza a tabela scores
//
// Regras:
//   Bloqueio permanente — não tentou acessar o site nenhuma vez = +20 pts
//   Limite diário ≤ 60min — não ultrapassou = +10 pts
//   Limite diário > 60min — não ultrapassou = +5 pts

const cron = require("node-cron");
const db   = require("../db/database");

function runScoring() {
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  console.log(`[scoringJob] Iniciando cálculo de pontos para ${today}...`);

  const allUsers = db.prepare("SELECT id FROM users").all();
  let totalUpdated = 0;

  allUsers.forEach(user => {
    const limits = db
      .prepare("SELECT * FROM limits WHERE user_id = ? AND ativo = 1")
      .all(user.id);

    let gained = 0;

    limits.forEach(limit => {
      if (limit.permanent) {
        // Verifica se o usuário tentou acessar o site bloqueado hoje
        const attempts = db.prepare(`
          SELECT COUNT(*) as cnt FROM sessions
          WHERE user_id = ? AND domain = ? AND date = ?
        `).get(user.id, limit.domain, today);

        if (attempts.cnt === 0) {
          gained += 20;
          console.log(`  [+20] user=${user.id} domínio=${limit.domain} (bloqueio permanente respeitado)`);
        }

      } else {
        // Soma tempo total usado no site hoje
        const usage = db.prepare(`
          SELECT COALESCE(SUM(total_seconds), 0) as total
          FROM sessions
          WHERE user_id = ? AND domain = ? AND date = ? AND ended_at IS NOT NULL
        `).get(user.id, limit.domain, today);

        const usedMinutes  = Math.round(usage.total / 60);
        const limitMinutes = limit.limit_minutes;

        if (usedMinutes < limitMinutes) {
          const pts = limitMinutes <= 60 ? 10 : 5;
          gained += pts;
          console.log(`  [+${pts}] user=${user.id} domínio=${limit.domain} usado=${usedMinutes}min limite=${limitMinutes}min`);
        }
      }
    });

    if (gained > 0) {
      // Upsert na tabela scores
      db.prepare(`
        INSERT INTO scores (user_id, points, updated_at)
        VALUES (?, ?, datetime('now'))
        ON CONFLICT(user_id) DO UPDATE SET
          points     = points + excluded.points,
          updated_at = excluded.updated_at
      `).run(user.id, gained);

      totalUpdated++;
    }
  });

  console.log(`[scoringJob] Concluído. ${totalUpdated} usuários pontuados.`);
}

// ─── AGENDAMENTO ──────────────────────────────────────────────────────────
// Executa todos os dias às 23:59
cron.schedule("59 23 * * *", () => {
  runScoring();
}, { timezone: "America/Sao_Paulo" });

// Exporta função para testes manuais via endpoint administrativo
module.exports = { runScoring };
