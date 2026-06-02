// DailyGoals.jsx
// RF-06, RF-07: Exibe metas do dia e progresso de recompensas

export default function DailyGoals({ goals = [] }) {
  return (
    <div className="daily-goals">
      <h3>Metas do Dia</h3>
      {goals.length === 0 && (
        <p className="empty-state">Nenhuma meta definida ainda. Configure seus limites!</p>
      )}
      {goals.map((goal) => (
        <div key={goal.id} className={`goal-item ${goal.completed ? "completed" : ""}`}>
          <span>{goal.label}</span>
          <span>{goal.completed ? "✅ +10 pts" : "⏳ Em andamento"}</span>
        </div>
      ))}
    </div>
  );
}
