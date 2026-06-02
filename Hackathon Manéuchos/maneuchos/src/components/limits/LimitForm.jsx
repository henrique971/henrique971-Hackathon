// LimitForm.jsx
// UC-05, UC-08, UC-09: Formulário para adicionar novo limite
// RF-02: Limite por domínio com tempo em minutos ou bloqueio permanente
// RN-03: Confirmação única — depois o bloqueio é automático

import { useState } from "react";
import Button from "../common/Button";

export default function LimitForm({ onSave, onCancel }) {
  const [domain, setDomain] = useState("");
  const [minutes, setMinutes] = useState(30);
  const [permanent, setPermanent] = useState(false);

  const handleSave = () => {
    if (!domain) return;
    onSave({ domain, limitMinutes: minutes, permanent });
  };

  return (
    <div className="limit-form">
      <h3>Novo Limite</h3>

      <label>Domínio (ex: instagram.com)</label>
      <input
        type="text"
        placeholder="instagram.com"
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={permanent}
          onChange={(e) => setPermanent(e.target.checked)}
        />
        Bloqueio permanente
      </label>

      {!permanent && (
        <>
          <label>Limite diário (minutos)</label>
          <input
            type="number"
            min={5}
            max={480}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
          />
        </>
      )}

      <p className="form-warning">
        Atenção: após salvar, o bloqueio será automático. Só poderá ser alterado
        na sua janela de edição.
      </p>

      <div className="form-actions">
        <Button onClick={handleSave} variant="primary">Salvar Limite</Button>
        <Button onClick={onCancel} variant="ghost">Cancelar</Button>
      </div>
    </div>
  );
}
