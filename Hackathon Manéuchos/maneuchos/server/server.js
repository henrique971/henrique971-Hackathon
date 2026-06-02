// server.js — Ponto de entrada do servidor Manéuchos
// Porta: 3000
// Todas as rotas validadas e registradas aqui

const express = require("express");
const cors    = require("cors");

const authRoutes    = require("./routes/auth");
const limitsRoutes  = require("./routes/limits");
const sessionsRoutes = require("./routes/sessions");
const rankingRoutes = require("./routes/ranking");

// Inicia o job de pontuação automática (23:59 todo dia)
require("./jobs/scoringJob");

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── MIDDLEWARES ──────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Log básico de requisições
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ─── ROTAS ────────────────────────────────────────────────────────────────
app.use("/api/auth",     authRoutes);     // POST /register  POST /login
app.use("/api/limits",   limitsRoutes);   // GET POST PUT DELETE
app.use("/api/sessions", sessionsRoutes); // POST /start  POST /end  GET /  GET /today
app.use("/api/ranking",  rankingRoutes);  // GET /

// Health check
app.get("/api/health", (_req, res) => res.json({ status: "ok", ts: new Date().toISOString() }));

// ─── 404 ──────────────────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ error: "Rota não encontrada." }));

// ─── ERROS ────────────────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Erro interno do servidor." });
});

// ─── START ────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Manéuchos server rodando na porta ${PORT}`);
  console.log("Rotas disponíveis:");
  console.log("  POST   /api/auth/register");
  console.log("  POST   /api/auth/login");
  console.log("  GET    /api/limits");
  console.log("  POST   /api/limits");
  console.log("  PUT    /api/limits/:domain");
  console.log("  DELETE /api/limits/:domain");
  console.log("  POST   /api/sessions/start");
  console.log("  POST   /api/sessions/end");
  console.log("  GET    /api/sessions");
  console.log("  GET    /api/sessions/today");
  console.log("  GET    /api/ranking");
});
