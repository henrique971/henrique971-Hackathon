// routes/auth.js
// POST /api/auth/register — Cadastro com senha criptografada
// POST /api/auth/login    — Login com retorno de JWT válido por 24h

const express = require("express");
const bcrypt  = require("bcryptjs");
const jwt     = require("jsonwebtoken");
const db      = require("../db/database");

const router     = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "maneuchos_secret_dev";

// ─── POST /api/auth/register ───────────────────────────────────────────────
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email e senha são obrigatórios." });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Senha deve ter no mínimo 6 caracteres." });
  }

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return res.status(409).json({ error: "Email já cadastrado." });
  }

  const hash = await bcrypt.hash(password, 10);
  const result = db
    .prepare("INSERT INTO users (email, password) VALUES (?, ?)")
    .run(email, hash);

  // Cria entrada de pontuação zerada
  db.prepare("INSERT INTO scores (user_id, points) VALUES (?, 0)").run(result.lastInsertRowid);

  return res.status(201).json({ message: "Usuário criado com sucesso." });
});

// ─── POST /api/auth/login ──────────────────────────────────────────────────
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email e senha são obrigatórios." });
  }

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user) {
    return res.status(401).json({ error: "Credenciais inválidas." });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: "Credenciais inválidas." });
  }

  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "24h" });

  return res.json({
    token,
    user: { id: user.id, email: user.email },
  });
});

module.exports = router;
