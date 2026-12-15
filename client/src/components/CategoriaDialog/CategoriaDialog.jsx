import { useEffect, useRef } from "react";

import "./CategoriaDialog.css";

export default function CategoriaDialog({
  open,
  form,
  tipos,
  loadingTipos,
  saving,
  updateForm,
  onClose,
  onSubmit,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="category-dialog"
      aria-labelledby="category-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="category-dialog-heading">
        <h2 id="category-dialog-title">Nova categoria de despesa</h2>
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
      <form onSubmit={onSubmit}>
        <label>
          Nome
          <input
            name="Nome"
            value={form.Nome}
            onChange={updateForm}
            maxLength={120}
            required
            autoFocus
          />
        </label>
        <label>
          Tipo
          <select
            name="TipoID"
            value={form.TipoID}
            onChange={updateForm}
            disabled={loadingTipos || tipos.length === 0}
            required
          >
            {tipos.length === 0 && (
              <option value="">
                {loadingTipos ? "Carregando..." : "Nenhum tipo disponível"}
              </option>
            )}
            {tipos.map((tipo) => (
              <option key={tipo.ID} value={String(tipo.ID)}>
                {tipo.Nome}
              </option>
            ))}
          </select>
        </label>
        <label>
          Importância
          <select
            name="Importancia"
            value={form.Importancia}
            onChange={updateForm}
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="Previsto"
            checked={form.Previsto}
            onChange={updateForm}
          />
          Categoria prevista
        </label>
        <button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Cadastrar categoria"}
        </button>
      </form>
    </dialog>
  );
}
