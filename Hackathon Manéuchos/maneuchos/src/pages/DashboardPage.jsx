// DashboardPage.jsx
// UC-02: Visualizar Painel
// Tela principal com resumo do uso digital do dia

import UsageSummary from "../components/dashboard/UsageSummary";
import DailyGoals from "../components/dashboard/DailyGoals";
import PointsBadge from "../components/dashboard/PointsBadge";

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <h2>Olá! Aqui está seu dia até agora.</h2>
      <PointsBadge />
      <UsageSummary />
      <DailyGoals />
    </div>
  );
}
