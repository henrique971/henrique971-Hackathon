// Sidebar.jsx
// Navegação lateral para versão desktop

export default function Sidebar({ currentPage }) {
  const links = [
    { href: "/dashboard", label: "Painel",        icon: "⊞" },
    { href: "/limits",    label: "Limites",        icon: "⏱" },
    { href: "/stats",     label: "Estatísticas",   icon: "📊" },
    { href: "/focus",     label: "Foco",           icon: "🎯" },
    { href: "/rewards",   label: "Recompensas",    icon: "🏆" },
  ];

  return (
    <aside className="sidebar">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={`sidebar-link ${currentPage === link.href ? "active" : ""}`}
        >
          <span className="icon">{link.icon}</span>
          <span>{link.label}</span>
        </a>
      ))}
    </aside>
  );
}
