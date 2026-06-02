// FocusPage.jsx
// UC-03: Iniciar Sessão de Foco
// Timer pomodoro com bloqueio de sites durante sessão

import FocusTimer from "../components/focus/FocusTimer";
import BlockList from "../components/focus/BlockList";

export default function FocusPage() {
  return (
    <div className="focus-page">
      <h2>Sessão de Foco</h2>
      <FocusTimer />
      <BlockList />
    </div>
  );
}
