// AchievementCard.jsx
// RF-06, RN-04: Card de conquista/badge cosmético
// Sem vantagens funcionais, apenas visuais

export default function AchievementCard({ achievement }) {
  const { icon, name, description, points, unlocked } = achievement;

  return (
    <div className={`achievement-card ${unlocked ? "unlocked" : "locked"}`}>
      <span className="achievement-icon">{icon}</span>
      <div className="achievement-info">
        <strong>{name}</strong>
        <p>{description}</p>
        <span className="achievement-cost">{points} pts</span>
      </div>
      {unlocked
        ? <span className="status">Desbloqueado ✅</span>
        : <button disabled={true}>Bloqueado 🔒</button>
      }
    </div>
  );
}
