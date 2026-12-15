import { currency, formatDate } from "../../utils/formatters.js";
import "./IncomeList.css";

export default function IncomeList({ rendas, despesas, loading }) {
  const movimentos = [
    ...rendas.map((renda) => ({
      id: `renda-${renda.ID}`,
      tipo: "renda",
      nome: renda.Nome,
      detalhe: renda.TipoDeRenda,
      data: renda.Data,
      valor: renda.ValorRecebido,
    })),
    ...despesas.map((despesa) => ({
      id: `despesa-${despesa.ID}`,
      tipo: "despesa",
      nome: despesa.Nome,
      detalhe: despesa.Motivo,
      data: despesa.Data,
      valor: despesa.Valor,
    })),
  ].sort((first, second) => second.data.localeCompare(first.data));

  return (
    <section
      className="panel list-panel full-list"
      aria-labelledby="list-title"
    >
      <div className="panel-heading">
        <div>
          <p className="eyebrow">MOVIMENTAÇÕES</p>
          <h2 id="list-title">Rendas e despesas</h2>
        </div>
        <span className="count">{movimentos.length}</span>
      </div>

      {loading ? (
        <p className="empty-state">Carregando movimentações...</p>
      ) : movimentos.length === 0 ? (
        <p className="empty-state">Nenhuma renda ou despesa cadastrada.</p>
      ) : (
        <ul className="income-list">
          {movimentos.map((movimento) => {
            const isDespesa = movimento.tipo === "despesa";

            return (
              <li
                className={`income-item ${isDespesa ? "expense-item" : ""}`}
                key={movimento.id}
              >
                <span
                  className={isDespesa ? "despesa-icon" : "income-icon"}
                  aria-hidden="true"
                >
                  {isDespesa ? "↙" : "↗"}
                </span>
                <div className="income-details">
                  <strong>{movimento.nome}</strong>
                  <span>
                    {isDespesa ? "Despesa" : movimento.detalhe}
                    {movimento.detalhe && isDespesa && (
                      <>
                        {" "}
                        <span aria-hidden="true">·</span> {movimento.detalhe}
                      </>
                    )}{" "}
                    <span aria-hidden="true">·</span>{" "}
                    {formatDate(movimento.data)}
                  </span>
                </div>
                <strong
                  className={isDespesa ? "despesa-value" : "income-value"}
                >
                  {isDespesa ? "−" : "+"}
                  {currency.format(Number(movimento.valor))}
                </strong>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
