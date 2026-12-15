import { useEffect, useRef, useState } from "react";

import "./DeleteConfirmDialog.css";

export default function DeleteConfirmDialog({
  item,
  itemType,
  deleting,
  onClose,
  onConfirm,
}) {
  const dialogRef = useRef(null);
  const [confirmationName, setConfirmationName] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (await onConfirm(item.ID, { Nome: confirmationName })) onClose();
  }

  const matches = confirmationName.trim() === item.Nome;

  return (
    <dialog
      ref={dialogRef}
      className="edit-dialog delete-confirm-dialog"
      aria-labelledby="delete-confirm-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!deleting) onClose();
      }}
    >
      <div className="edit-dialog-heading">
        <h2 id="delete-confirm-title">Excluir {itemType}</h2>
        <button
          type="button"
          className="category-dialog-close"
          aria-label="Fechar"
          onClick={onClose}
          disabled={deleting}
        >
          ×
        </button>
      </div>
      <form onSubmit={submit}>
        <p className="delete-confirm-warning">
          Esta ação não poderá ser desfeita. Digite o nome{" "}
          <strong>{item.Nome}</strong> para confirmar.
        </p>
        <label>
          Nome do {itemType}
          <input
            value={confirmationName}
            onChange={(event) => setConfirmationName(event.target.value)}
            placeholder={item.Nome}
            maxLength={120}
            required
            autoFocus
          />
        </label>
        <div className="edit-dialog-actions">
          <button
            type="button"
            className="edit-dialog-cancel"
            onClick={onClose}
            disabled={deleting}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="delete-confirm-button"
            disabled={deleting || !matches}
          >
            {deleting ? "Excluindo..." : "Excluir"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
