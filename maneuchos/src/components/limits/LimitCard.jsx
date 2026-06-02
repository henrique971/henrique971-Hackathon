// LimitCard.jsx
// UC-06, UC-07: Exibe um limite individual com opções de editar e excluir
// RN-02: Só permite edição dentro da janela de edição definida

export default function LimitCard({ limit, onEdit, onRemove, canEdit = true }) {
  return (
    <div className="limit-card">
      <div className="limit-info">
        <strong>{limit.domain}</strong>
        <span>
          {limit.permanent
            ? "Bloqueio permanente"
            : `${limit.limitMinutes} min/dia`}
        </span>
      </div>
      <div className="limit-actions">
        <button
          onClick={() => onEdit?.(limit)}
          disabled={!canEdit}
          title={!canEdit ? "Fora da janela de edição" : "Editar"}
        >
          ✏️
        </button>
        <button
          onClick={() => onRemove?.(limit.domain)}
          disabled={!canEdit}
          title={!canEdit ? "Fora da janela de edição" : "Excluir"}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
