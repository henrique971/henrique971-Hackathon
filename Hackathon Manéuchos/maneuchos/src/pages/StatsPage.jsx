// StatsPage.jsx
// UC-04: Visualizar Estatísticas
// Exibe histórico de uso por período com gráficos

import UsageChart from "../components/stats/UsageChart";
import SiteList from "../components/stats/SiteList";

export default function StatsPage() {
  return (
    <div className="stats-page">
      <h2>Estatísticas de Uso</h2>
      <UsageChart />
      <SiteList />
    </div>
  );
}
