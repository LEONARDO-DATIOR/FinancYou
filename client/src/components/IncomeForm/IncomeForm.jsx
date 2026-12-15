import "./IncomeForm.css";

export default function IncomeForm({ form, saving, updateForm, onSubmit }) {
  return (
    <section
      className="panel form-panel form-page"
      aria-labelledby="form-title"
    >
      <h2 id="form-title">Dados da renda</h2>
      <form onSubmit={onSubmit}>
        <label>
          Tipo de renda
          <select
            name="TipoDeRenda"
            value={form.TipoDeRenda}
            onChange={updateForm}
          >
            <option>Salário</option>
            <option>Freelance</option>
            <option>Investimentos</option>
            <option>Outros</option>
          </select>
        </label>
        <label>
          Nome
          <input
            name="Nome"
            value={form.Nome}
            onChange={updateForm}
            placeholder="Ex.: Salário mensal"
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
              placeholder="0,00"
              min="0.01"
              step="0.01"
              required
            />
          </label>
        </div>
        <button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Cadastrar renda"}
        </button>
      </form>
    </section>
  );
}
