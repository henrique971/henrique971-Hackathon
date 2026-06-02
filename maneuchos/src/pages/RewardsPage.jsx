// RewardsPage.jsx
// UC-10: Visualizar Pontos
// Exibe pontos acumulados, histórico e itens cosméticos disponíveis

import PointsDisplay from "../components/rewards/PointsDisplay";
import AchievementCard from "../components/rewards/AchievementCard";

export default function RewardsPage() {
  return (
    <div className="rewards-page">
      <h2>Recompensas</h2>
      <PointsDisplay />
      <div className="achievements-grid">
        {/* UC-S02, UC-S03: pontos calculados e atualizados pelo sistema */}
      </div>
    </div>
  );
}
