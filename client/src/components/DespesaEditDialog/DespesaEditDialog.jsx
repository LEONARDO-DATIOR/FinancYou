import { useEffect, useRef, useState } from "react";

import "./DespesaEditDialog.css";

export default function DespesaEditDialog({
  despesa,
  categorias,
  rendas,
  loadingRendas,
  saving,
  onClose,
  onSave,
}) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState(() => ({
    Nome: despesa.Nome,
    Motivo: despesa.Motivo,
    Data: despesa.Data,
    FormaDePagamento: despesa.FormaDePagamento,
    CategoriaID: String(despesa.CategoriaID),
    RendaID: despesa.RendaID == null ? "" : String(despesa.RendaID),
    Valor: String(despesa.Valor),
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
    if (await onSave(despesa.ID, form)) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="edit-dialog"
      aria-labelledby="edit-expense-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!saving) onClose();
      }}
    >
      <div className="edit-dialog-heading">
        <h2 id="edit-expense-title">Editar despesa</h2>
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
          Motivo
          <textarea
            name="Motivo"
            value={form.Motivo}
            onChange={updateForm}
            maxLength={500}
            rows="3"
            required
          />
        </label>
        <label>
          Renda referente
          <select
            name="RendaID"
            value={form.RendaID}
            onChange={updateForm}
            disabled={loadingRendas}
          >
            <option value="">Pendente (sem renda vinculada)</option>
            {rendas.map((renda) => (
              <option key={renda.ID} value={String(renda.ID)}>
                {renda.Nome}
              </option>
            ))}
          </select>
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
            Valor (R$)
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
        <div className="form-row">
          <label>
            Forma de pagamento
            <select
              name="FormaDePagamento"
              value={form.FormaDePagamento}
              onChange={updateForm}
            >
              <option value="Credito">Crédito</option>
              <option value="Debito">Débito</option>
              <option value="Dinheiro">Dinheiro</option>
              <option value="Pix">Pix</option>
              <option value="Boleto">Boleto</option>
              <option value="Outros">Outros</option>
            </select>
          </label>
          <label>
            Categoria
            <select
              name="CategoriaID"
              value={form.CategoriaID}
              onChange={updateForm}
              disabled={categorias.length === 0}
              required
            >
              {categorias.map((categoria) => (
                <option key={categoria.ID} value={String(categoria.ID)}>
                  {categoria.Nome}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="edit-dialog-note">
          Tipo: {despesa.Previsto ? "Despesa prevista" : "Despesa comum"}.
          {despesa.GastoPrevistoID &&
            " O vínculo com o gasto previsto não pode ser alterado aqui; alterações no valor atualizam o saldo previsto. Se o gasto previsto estiver finalizado, o valor não poderá ser alterado."}
        </p>
        <div className="edit-dialog-actions">
          <button
            type="button"
            className="edit-dialog-cancel"
            onClick={onClose}
            disabled={saving}
          >
            Cancelar
          </button>
          <button type="submit" disabled={saving || categorias.length === 0}>
            {saving ? "Salvando..." : "Salvar alterações"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
