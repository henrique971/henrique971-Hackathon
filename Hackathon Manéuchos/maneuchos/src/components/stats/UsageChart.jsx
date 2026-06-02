// UsageChart.jsx
// UC-04, RF-01: Gráfico de uso por período (dia/semana/mês)

import { useState } from "react";

export default function UsageChart({ data = {} }) {
  const [period, setPeriod] = useState("day");

  return (
    <div className="usage-chart">
      <div className="period-tabs">
        {["day", "week", "month"].map((p) => (
          <button
            key={p}
            className={period === p ? "active" : ""}
            onClick={() => setPeriod(p)}
          >
            {p === "day" ? "Hoje" : p === "week" ? "Semana" : "Mês"}
          </button>
        ))}
      </div>
      <div className="chart-area">
        {/* TODO: integrar com biblioteca de gráficos (ex: Recharts) */}
        <p className="placeholder">Gráfico de uso — {period}</p>
      </div>
    </div>
  );
}
