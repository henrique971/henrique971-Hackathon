// Notification.jsx
// UC-S04: Exibir aviso de 10 minutos restantes
// UC-S05: Exibir mensagem de bloqueio consciente
// RN-05: Mensagens de apoio, nunca punitivas

const MESSAGES = {
  warning:  "Você está quase no seu limite de hoje. Que tal ir devagar? 🌿",
  blocked:  "Você chegou no seu limite de hoje. Respira, você foi bem! ✨",
  focus:    "Sessão de foco em andamento. Você consegue! 🎯",
  success:  "Meta cumprida! Você ganhou pontos. Continue assim! 🏆",
};

export default function Notification({ type, onClose }) {
  if (!type) return null;

  return (
    <div className={`notification notification--${type}`}>
      <span>{MESSAGES[type]}</span>
      <button onClick={onClose}>×</button>
    </div>
  );
}
