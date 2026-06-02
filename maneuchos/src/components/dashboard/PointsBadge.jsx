// PointsBadge.jsx
// UC-10, RF-06: Exibe pontos acumulados em destaque no painel

export default function PointsBadge({ points = 0 }) {
  return (
    <div className="points-badge">
      <span className="points-value">{points}</span>
      <span className="points-label">pontos acumulados</span>
    </div>
  );
}
