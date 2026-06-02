// FocusTimer.jsx
// UC-03: Timer da sessão de foco (estilo Pomodoro)
// RF-04: Envia notificação ao fim da sessão
// RF-06: Pontos concedidos ao completar sem interrupção

import { useState, useEffect, useRef } from "react";

export default function FocusTimer({ onComplete }) {
  const [duration, setDuration]   = useState(25);  // minutos
  const [remaining, setRemaining] = useState(null); // segundos
  const [running, setRunning]     = useState(false);
  const interval = useRef(null);

  const start = () => {
    setRemaining(duration * 60);
    setRunning(true);
  };

  const stop = () => {
    setRunning(false);
    clearInterval(interval.current);
    setRemaining(null);
  };

  useEffect(() => {
    if (!running || remaining === null) return;
    interval.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(interval.current);
          setRunning(false);
          onComplete?.();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(interval.current);
  }, [running]);

  const fmt = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="focus-timer">
      {!running ? (
        <>
          <label>Duração (minutos)
            <input type="number" min={5} max={120} value={duration}
              onChange={(e) => setDuration(Number(e.target.value))} />
          </label>
          <button onClick={start}>▶ Iniciar Foco</button>
        </>
      ) : (
        <>
          <div className="timer-display">{fmt(remaining)}</div>
          <button onClick={stop}>⏹ Encerrar</button>
        </>
      )}
    </div>
  );
}
