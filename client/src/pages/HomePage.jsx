import { currency } from "../utils/formatters.js";

export default function HomePage({
  totalRendas,
  quantidade,
  loading,
  navigate,
}) {
  return (
    <>
      <section className="intro home-intro">
        <p className="eyebrow">CONTROLE FINANCEIRO</p>
        <h1>Seu dinheiro, em perspectiva.</h1>
        <p>Organize suas entradas e acompanhe o que você recebe.</p>
        <div className="home-actions">
          <a
            className="primary-link"
            href="/cadastro"
            onClick={(event) => navigate(event, "/cadastro")}
          >
            Cadastrar renda <span aria-hidden="true">↗</span>
          </a>
          <a
            className="secondary-link"
            href="/rendas"
            onClick={(event) => navigate(event, "/rendas")}
          >
            Ver listagem
          </a>
        </div>
      </section>

      <section className="summary-grid" aria-label="Resumo das rendas">
        <article className="summary-panel">
          <p className="eyebrow">RENDAS CADASTRADAS</p>
          <strong>{loading ? "..." : quantidade}</strong>
          <span>entradas registradas</span>
        </article>
        <article className="summary-panel total-summary">
          <p className="eyebrow">VALOR TOTAL</p>
          <strong>{loading ? "..." : currency.format(totalRendas)}</strong>
          <span>soma das rendas cadastradas</span>
        </article>
      </section>
    </>
  );
}
