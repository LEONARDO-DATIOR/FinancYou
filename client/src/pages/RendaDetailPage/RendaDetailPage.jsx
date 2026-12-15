import { currency, formatDate } from "../../utils/formatters.js";
import "./RendaDetailPage.css";

const formaPagamentoLabel = {
  Credito: "Crédito",
  Debito: "Débito",
  Dinheiro: "Dinheiro",
  Pix: "Pix",
  Boleto: "Boleto",
  Outros: "Outros",
};

export default function RendaDetailPage({
  renda,
  despesas,
  loadingRendas,
  loadingDespesas,
  onBack,
}) {
  if (loadingRendas) {
    return <p className="empty-state">Carregando renda...</p>;
  }

  if (!renda) {
    return (
      <section className="intro">
        <p className="eyebrow">ACOMPANHAMENTO</p>
        <h1>Renda não encontrada</h1>
        <button type="button" className="secondary-link" onClick={onBack}>
          Voltar para rendas
        </button>
      </section>
    );
  }

  return (
    <>
      <section className="intro">
        <p className="eyebrow">DETALHES DA RENDA</p>
        <h1>{renda.Nome}</h1>
        <button type="button" className="secondary-link" onClick={onBack}>
          Voltar para rendas
        </button>
      </section>

      <section
        className="panel renda-detail-panel"
        aria-labelledby="renda-info-title"
      >
        <div className="panel-heading">
          <div>
            <p className="eyebrow">INFORMAÇÕES</p>
            <h2 id="renda-info-title">Dados da renda</h2>
          </div>
        </div>
        <dl className="renda-detail-fields">
          <div>
            <dt>Identificação</dt>
            <dd>{renda.ID}</dd>
          </div>
          <div>
            <dt>Nome</dt>
            <dd>{renda.Nome}</dd>
          </div>
          <div>
            <dt>Tipo de renda</dt>
            <dd>{renda.TipoDeRenda}</dd>
          </div>
          <div>
            <dt>Data</dt>
            <dd>{formatDate(renda.Data)}</dd>
          </div>
          <div>
            <dt>Valor recebido</dt>
            <dd>{currency.format(Number(renda.ValorRecebido))}</dd>
          </div>
          <div>
            <dt>Valor restante</dt>
            <dd>{currency.format(Number(renda.ValorRestante))}</dd>
          </div>
        </dl>
      </section>

      <section
        className="panel list-panel renda-detail-expenses"
        aria-labelledby="renda-expenses-title"
      >
        <div className="panel-heading">
          <div>
            <p className="eyebrow">VÍNCULOS</p>
            <h2 id="renda-expenses-title">Despesas vinculadas</h2>
          </div>
          <span className="count">{despesas.length}</span>
        </div>

        {loadingDespesas ? (
          <p className="empty-state">Carregando despesas...</p>
        ) : despesas.length === 0 ? (
          <p className="empty-state">Nenhuma despesa vinculada a esta renda.</p>
        ) : (
          <div className="planned-table-wrap">
            <table className="planned-table">
              <thead>
                <tr>
                  <th scope="col">Data</th>
                  <th scope="col">Nome</th>
                  <th scope="col">Motivo</th>
                  <th scope="col">Pagamento</th>
                  <th scope="col">Prevista</th>
                  <th scope="col">Valor</th>
                </tr>
              </thead>
              <tbody>
                {despesas.map((despesa) => (
                  <tr key={despesa.ID}>
                    <td>{formatDate(despesa.Data)}</td>
                    <th scope="row">{despesa.Nome}</th>
                    <td>{despesa.Motivo}</td>
                    <td>{formaPagamentoLabel[despesa.FormaDePagamento]}</td>
                    <td>{despesa.Previsto ? "Sim" : "Não"}</td>
                    <td>{currency.format(Number(despesa.Valor))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
