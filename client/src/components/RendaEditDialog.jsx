import { useEffect, useRef, useState } from "react";

export default function RendaEditDialog({ renda, saving, onClose, onSave }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState(() => ({
    TipoDeRenda: renda.TipoDeRenda,
    Nome: renda.Nome,
    Data: renda.Data,
    Valor: String(renda.ValorRecebido),
  }));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (await onSave(renda.ID, form)) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="edit-dialog"
      aria-labelledby="edit-income-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!saving) onClose();
      }}
    >
      <div className="edit-dialog-heading">
        <h2 id="edit-income-title">Editar renda</h2>
        <button
          type="button"
          className="category-dialog-close"
          aria-label="Fechar"
          onClick={onClose}
          disabled={saving}
        >
          ×
        </button>
      </div>
      <form onSubmit={submit}>
        <label>
          Tipo de renda
          <input
            name="TipoDeRenda"
            value={form.TipoDeRenda}
            onChange={updateForm}
            maxLength={120}
            required
            autoFocus
          />
        </label>
        <label>
          Nome
          <input
            name="Nome"
            value={form.Nome}
            onChange={updateForm}
            maxLength={120}
            required
          />
        </label>
        <div className="form-row">
          <label>
            Data
            <input
              type="date"
              name="Data"
              value={form.Data}
              onChange={updateForm}
              required
            />
          </label>
          <label>
            Valor recebido (R$)
            <input
              type="number"
              name="Valor"
              value={form.Valor}
              onChange={updateForm}
              min="0.01"
              step="0.01"
              required
            />
          </label>
        </div>
        <div className="edit-dialog-actions">
          <button
            type="button"
            className="edit-dialog-cancel"
            onClick={onClose}
            disabled={saving}
          >
            Cancelar
          </button>
          <button type="submit" disabled={saving}>
            {saving ? "Salvando..." : "Salvar alterações"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
