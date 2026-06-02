// LoginPage.jsx
// UC-01: Fazer Login / Cadastro
// Tela de autenticação e criação de conta

import { useState } from "react";
import Button from "../components/common/Button";

export default function LoginPage() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    // TODO: integrar com backend de autenticação
    console.log(mode, email, password);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Manéuchos</h1>
        <p className="tagline">Bem-estar digital começa aqui.</p>

        <div className="tabs">
          <button onClick={() => setMode("login")} className={mode === "login" ? "active" : ""}>
            Entrar
          </button>
          <button onClick={() => setMode("register")} className={mode === "register" ? "active" : ""}>
            Criar Conta
          </button>
        </div>

        <input
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button onClick={handleSubmit} variant="primary">
          {mode === "login" ? "Entrar" : "Criar Conta"}
        </Button>
      </div>
    </div>
  );
}
