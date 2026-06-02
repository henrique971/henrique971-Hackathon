// Button.jsx
// Componente de botão reutilizável com variantes

export default function Button({ children, onClick, variant = "primary", disabled = false }) {
  const variants = {
    primary:   { background: "var(--color-accent)",      color: "var(--color-text-inverse)" },
    secondary: { background: "var(--color-bg-tertiary)", color: "var(--color-text-primary)" },
    danger:    { background: "var(--color-danger)",      color: "#fff" },
    ghost:     { background: "transparent",              color: "var(--color-accent)", border: "1px solid var(--color-accent)" },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...variants[variant],
        padding: "0.625rem 1.25rem",
        borderRadius: "var(--radius-md)",
        fontWeight: 500,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "opacity var(--transition-fast)",
      }}
    >
      {children}
    </button>
  );
}
