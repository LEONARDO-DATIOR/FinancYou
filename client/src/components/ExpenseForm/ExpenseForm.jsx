import CategoriaDialog from "../CategoriaDialog/CategoriaDialog.jsx";
import "./ExpenseForm.css";

export default function ExpenseForm({
  form,
  rendas,
  loadingRendas,
  categorias,
  gastosPrevistos,
  tipos,
  categoriaForm,
  loadingCategorias,
  loadingGastosPrevistos,
  loadingTipos,
  saving,
  savingCategoria,
  showCategoriaDialog,
  updateForm,
  updateCategoriaForm,
  openCategoriaDialog,
  closeCategoriaDialog,
  submitCategoria,
  onSubmit,
}) {
  const gastosDisponiveis = gastosPrevistos.filter(
    (gasto) =>
      !gasto.Finalizado &&
      Number(gasto.ParcelasPendentes) > 0 &&
      Number(gasto.ValorPendente) > 0,
  );

  return (
    <>
      <section
        className="panel form-panel form-page"
        aria-labelledby="expense-form-title"
      >
        <h2 id="expense-form-title">Dados da despesa</h2>
        <form onSubmit={onSubmit}>
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="Previsto"
              checked={form.Previsto}
              onChange={updateForm}
            />
            Despesa prevista
          </label>
          {form.Previsto && (
            <label>
              Gasto previsto
              <select
                name="GastoPrevistoID"
                value={form.GastoPrevistoID}
                onChange={updateForm}
                disabled={loadingGastosPrevistos || loadingCategorias}
                required
              >
                <option value="">
                  {loadingGastosPrevistos
                    ? "Carregando gastos previstos..."
                    : gastosDisponiveis.length > 0
                      ? "Selecione um gasto previsto"
                      : "Nenhum gasto previsto pendente disponível"}
                </option>
                {gastosDisponiveis.map((gasto) => (
                  <option key={gasto.ID} value={String(gasto.ID)}>
                    {gasto.Nome}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            Nome
            <input
              name="Nome"
              value={form.Nome}
              onChange={updateForm}
              placeholder="Ex.: Compras do mês"
              maxLength={120}
              required
            />
          </label>
          <label>
            Motivo
            <textarea
              name="Motivo"
              value={form.Motivo}
              onChange={updateForm}
              placeholder="Descreva o motivo da despesa"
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
                placeholder="0,00"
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
            <div className="category-field">
              <label htmlFor="expense-category">Categoria</label>
              <div className="category-select-row">
                <select
                  id="expense-category"
                  name="CategoriaID"
                  value={form.CategoriaID}
                  onChange={updateForm}
                  disabled={loadingCategorias || categorias.length === 0}
                  required
                >
                  {categorias.length === 0 && (
                    <option value="">
                      {loadingCategorias ? "Carregando..." : "Nenhuma categoria"}
                    </option>
                  )}
                  {categorias.map((categoria) => (
                    <option key={categoria.ID} value={String(categoria.ID)}>
                      {categoria.Nome}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="category-add-button"
                  aria-label="Cadastrar categoria"
                  title="Cadastrar categoria"
                  onClick={openCategoriaDialog}
                  disabled={loadingTipos}
                >
                  +
                </button>
              </div>
            </div>
          </div>
          <button
            type="submit"
            disabled={
              saving ||
              loadingCategorias ||
              (form.Previsto && !form.GastoPrevistoID)
            }
          >
            {saving ? "Salvando..." : "Cadastrar despesa"}
          </button>
        </form>
      </section>
      <CategoriaDialog
        open={showCategoriaDialog}
        form={categoriaForm}
        tipos={tipos}
        loadingTipos={loadingTipos}
        saving={savingCategoria}
        updateForm={updateCategoriaForm}
        onClose={closeCategoriaDialog}
        onSubmit={submitCategoria}
      />
    </>
  );
}
