// Header.jsx
// Cabeçalho global com navegação principal

export default function Header({ user }) {
  return (
    <header className="header">
      <span className="logo">Manéuchos</span>
      <nav>
        <a href="/dashboard">Painel</a>
        <a href="/limits">Limites</a>
        <a href="/stats">Estatísticas</a>
        <a href="/focus">Foco</a>
        <a href="/rewards">Recompensas</a>
      </nav>
      <span className="user-info">{user?.email}</span>
    </header>
  );
}
