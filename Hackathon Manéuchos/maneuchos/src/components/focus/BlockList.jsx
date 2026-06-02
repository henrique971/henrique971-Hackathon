// BlockList.jsx
// UC-03: Lista de sites bloqueados durante a sessão de foco

import { useState } from "react";

export default function BlockList({ onUpdate }) {
  const [sites, setSites] = useState([]);
  const [input, setInput] = useState("");

  const add = () => {
    if (!input || sites.includes(input)) return;
    const updated = [...sites, input.toLowerCase().trim()];
    setSites(updated);
    onUpdate?.(updated);
    setInput("");
  };

  const remove = (site) => {
    const updated = sites.filter((s) => s !== site);
    setSites(updated);
    onUpdate?.(updated);
  };

  return (
    <div className="block-list">
      <h3>Bloquear Durante o Foco</h3>
      <div className="add-site">
        <input
          placeholder="ex: youtube.com"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <button onClick={add}>Adicionar</button>
      </div>
      <ul>
        {sites.map((site) => (
          <li key={site}>
            <span>{site}</span>
            <button onClick={() => remove(site)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
