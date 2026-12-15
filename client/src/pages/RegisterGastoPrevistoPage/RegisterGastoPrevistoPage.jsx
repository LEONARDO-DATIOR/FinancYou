import GastoPrevistoList from "../../components/GastoPrevistoList/GastoPrevistoList.jsx";

export default function RegisterGastoPrevistoPage({
  form,
  tipos,
  loadingTipos,
  gastosPrevistos,
  loadingGastosPrevistos,
  updatingGastoID,
  saving,
  updateForm,
  onToggleFinalizado,
  onDelete,
  onSubmit,
}) {
  return (
    <>
      <section className="intro">
        <p className="eyebrow">NOVA SAÍDA</p>
        <h1>Cadastrar gasto previsto</h1>
        <p>Planeje uma despesa futura e acompanhe seus pagamentos.</p>
      </section>
      <GastoPrevistoList
        gastosPrevistos={gastosPrevistos}
        loading={loadingGastosPrevistos}
        updatingID={updatingGastoID}
        saving={saving}
        onToggleFinalizado={onToggleFinalizado}
        onDelete={onDelete}
      />
      <section
        className="panel form-panel form-page"
        aria-labelledby="planned-expense-title"
      >
        <h2 id="planned-expense-title">Dados do gasto previsto</h2>
        <form onSubmit={onSubmit}>
          <label>
            Nome
            <input
              name="Nome"
              value={form.Nome}
              onChange={updateForm}
              placeholder="Ex.: Curso de idiomas"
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
              placeholder="Descreva o motivo do gasto"
              maxLength={500}
              rows="3"
              required
            />
          </label>
          <label>
            Valor total (R$)
            <input
              type="number"
              name="ValorTotal"
              value={form.ValorTotal}
              onChange={updateForm}
              placeholder="0,00"
              min="0.01"
              step="0.01"
              disabled={form.TodoMes}
              required
            />
          </label>
          <label>
            Valor da parcela (R$)
            <input
              type="number"
              name="ValorParcela"
              value={form.ValorParcela}
              onChange={updateForm}
              placeholder="0,00"
              min="0.01"
              step="0.01"
              disabled={!form.TodoMes}
              required
            />
          </label>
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
              Tipo
              <select
                id="planned-expense-type"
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
          </div>
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="TodoMes"
              checked={form.TodoMes}
              onChange={updateForm}
            />
            Gasto por tempo limite
          </label>
          {form.TodoMes && (
            <div className="form-row">
              <label>
                Número de parcelas/mensalidades
                <input
                  type="number"
                  name="Parcelas"
                  value={form.Parcelas}
                  onChange={updateForm}
                  min="1"
                  step="1"
                  required
                />
              </label>
              <label>
                Dia da cobrança mensal
                <input
                  type="number"
                  name="DiaCobrancaMensal"
                  value={form.DiaCobrancaMensal}
                  onChange={updateForm}
                  min="1"
                  max="31"
                  step="1"
                  required
                />
              </label>
            </div>
          )}
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="ValorFixo"
              checked={form.ValorFixo}
              onChange={updateForm}
            />
            Valor fixo
          </label>
          <button type="submit" disabled={saving || loadingTipos}>
            {saving ? "Salvando..." : "Cadastrar gasto previsto"}
          </button>
        </form>
      </section>
    </>
  );
}
