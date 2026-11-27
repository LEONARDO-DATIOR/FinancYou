import { currency, formatDate } from "../utils/formatters.js";

export default function IncomeList({ rendas, loading }) {
  return (
    <section
      className="panel list-panel full-list"
      aria-labelledby="list-title"
    >
      <div className="panel-heading">
        <div>
          <p className="eyebrow">ENTRADAS</p>
          <h2 id="list-title">Listagem de rendas</h2>
        </div>
        <span className="count">{rendas.length}</span>
      </div>

      {loading ? (
        <p className="empty-state">Carregando rendas...</p>
      ) : rendas.length === 0 ? (
        <p className="empty-state">
          Nenhuma renda cadastrada. Adicione sua primeira entrada para começar.
        </p>
      ) : (
        <ul className="income-list">
          {rendas.map((renda) => (
            <li className="income-item" key={renda.ID}>
              <span className="income-icon" aria-hidden="true">
                ↗
              </span>
              <div className="income-details">
                <strong>{renda.Nome}</strong>
                <span>
                  {renda.TipoDeRenda} <span aria-hidden="true">·</span>{" "}
                  {formatDate(renda.Data)}
                </span>
              </div>
              <strong className="income-value">
                {currency.format(Number(renda.Valor))}
              </strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
