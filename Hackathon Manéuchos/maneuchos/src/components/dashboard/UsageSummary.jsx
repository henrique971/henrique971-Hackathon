// UsageSummary.jsx
// RF-01: Exibe resumo do tempo de uso dos sites monitorados hoje

export default function UsageSummary({ usageData = [] }) {
  const totalMinutes = usageData.reduce((sum, site) => sum + site.minutes, 0);

  return (
    <div className="usage-summary">
      <h3>Uso de Hoje</h3>
      <p className="total-time">{Math.floor(totalMinutes / 60)}h {totalMinutes % 60}min</p>
      <ul>
        {usageData.map((site) => (
          <li key={site.domain}>
            <span>{site.domain}</span>
            <span>{site.minutes}min</span>
            {/* Barra de progresso em relação ao limite */}
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min((site.minutes / site.limitMinutes) * 100, 100)}%`,
                  background: site.minutes >= site.limitMinutes * 0.9
                    ? "var(--color-warning)"
                    : "var(--color-accent)"
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
