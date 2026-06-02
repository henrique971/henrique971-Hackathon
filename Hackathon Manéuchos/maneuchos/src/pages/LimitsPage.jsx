// LimitsPage.jsx
// UC-05, UC-06, UC-07, UC-08, UC-09: Gerenciar Limites de Uso
// Permite adicionar, editar e excluir limites por domínio

import { useState } from "react";
import LimitCard from "../components/limits/LimitCard";
import LimitForm from "../components/limits/LimitForm";
import EditWindow from "../components/limits/EditWindow";

export default function LimitsPage() {
  const [limits, setLimits] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const addLimit = (newLimit) => {
    setLimits([...limits, newLimit]);
    setShowForm(false);
  };

  const removeLimit = (domain) => {
    setLimits(limits.filter((l) => l.domain !== domain));
  };

  return (
    <div className="limits-page">
      <h2>Meus Limites</h2>
      <EditWindow />

      <div className="limits-list">
        {limits.map((limit) => (
          <LimitCard key={limit.domain} limit={limit} onRemove={removeLimit} />
        ))}
      </div>

      {showForm ? (
        <LimitForm onSave={addLimit} onCancel={() => setShowForm(false)} />
      ) : (
        <button onClick={() => setShowForm(true)}>+ Adicionar Limite</button>
      )}
    </div>
  );
}
