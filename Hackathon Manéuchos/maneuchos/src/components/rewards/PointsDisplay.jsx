// PointsDisplay.jsx
// UC-10, RF-06, RF-07: Exibe total de pontos e histórico de conquistas
// RN-04: Pontos usados somente para cosméticos

export default function PointsDisplay({ total = 0, history = [] }) {
  return (
    <div className="points-display">
      <div className="total-points">
        <span className="points-number">{total}</span>
        <span className="points-unit">pontos</span>
      </div>
      <p className="points-info">
        Seus pontos podem ser trocados por temas, avatares e badges visuais.
      </p>
      <div className="points-history">
        <h4>Histórico</h4>
        {history.length === 0 && <p>Nenhum ponto ainda. Complete uma sessão de foco!</p>}
        {history.map((entry, i) => (
          <div key={i} className="history-row">
            <span>{entry.description}</span>
            <span className="pts">+{entry.points} pts</span>
            <span className="date">{entry.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
