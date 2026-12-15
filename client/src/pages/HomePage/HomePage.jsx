import { currency } from "../../utils/formatters.js";
import "./HomePage.css";

export default function HomePage({
  totalRendas,
  quantidadeRendas,
  totalDespesas,
  quantidadeDespesas,
  loading,
  navigate,
}) {
  return (
    <>
      <section className="intro home-intro">
        <p className="eyebrow">CONTROLE FINANCEIRO</p>
        <h1>Seu dinheiro, em perspectiva.</h1>
        <p>Organize suas rendas e acompanhe suas despesas.</p>
        <div className="home-actions">
          <a
            className="primary-link"
            href="/rendas"
            onClick={(event) => navigate(event, "/rendas")}
          >
            Rendas <span aria-hidden="true">↗</span>
          </a>
          <a
            className="secondary-link"
            href="/listagem"
            onClick={(event) => navigate(event, "/listagem")}
          >
            Ver listagem
          </a>
        </div>
      </section>

      <section className="summary-grid" aria-label="Resumo financeiro">
        <article className="summary-panel">
          <p className="eyebrow">RENDAS CADASTRADAS</p>
          <strong>{loading ? "..." : quantidadeRendas}</strong>
          <span>entradas registradas</span>
        </article>
        <article className="summary-panel total-summary">
          <p className="eyebrow">VALOR TOTAL</p>
          <strong>{loading ? "..." : currency.format(totalRendas)}</strong>
          <span>soma das rendas cadastradas</span>
        </article>
        <article className="summary-panel expense-summary">
          <p className="eyebrow">DESPESAS CADASTRADAS</p>
          <strong>{loading ? "..." : quantidadeDespesas}</strong>
          <span>saídas registradas</span>
        </article>
        <article className="summary-panel expense-summary">
          <p className="eyebrow">TOTAL DE DESPESAS</p>
          <strong>{loading ? "..." : currency.format(totalDespesas)}</strong>
          <span>soma das despesas cadastradas</span>
        </article>
      </section>
    </>
  );
}
