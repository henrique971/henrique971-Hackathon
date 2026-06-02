// EditWindow.jsx
// RF-03, RN-02: Janela de edição — horário em que o usuário pode alterar limites
// Fora desse horário, edições são bloqueadas

import { useState } from "react";

export default function EditWindow({ currentWindow, onSave }) {
  const [start, setStart] = useState(currentWindow?.start || "07:00");
  const [end, setEnd] = useState(currentWindow?.end || "07:30");

  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}`;
  const isInsideWindow = currentTime >= start && currentTime <= end;

  return (
    <div className="edit-window">
      <h3>Janela de Edição</h3>
      <p>Você só pode alterar seus limites neste horário.</p>

      <div className="window-times">
        <label>Início
          <input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
        </label>
        <label>Fim
          <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} />
        </label>
      </div>

      <div className={`window-status ${isInsideWindow ? "open" : "closed"}`}>
        {isInsideWindow
          ? "✅ Janela aberta — você pode editar agora"
          : `🔒 Fora da janela. Próxima abertura: ${start}`}
      </div>

      <button onClick={() => onSave?.({ start, end })}>Salvar Janela</button>
    </div>
  );
}
