import Navigation from "../Navigation/Navigation.jsx";
import Notice from "../Notice/Notice.jsx";
import "./AppShell.css";

export default function AppShell({ page, navigate, error, success, children }) {
  return (
    <main className="page">
      <header className="header">
        <a
          className="brand"
          href="/"
          onClick={(event) => navigate(event, "/")}
          aria-label="FinancYou - início"
        >
          <span className="brand-mark" aria-hidden="true">
            $
          </span>
          <span>
            Financ<span className="brand-accent">You</span>
          </span>
        </a>
        <span className="header-note">
          Seu controle financeiro, mais simples.
        </span>
      </header>

      <Navigation page={page} navigate={navigate} />

      {error && <Notice tone="error">{error}</Notice>}
      {success &&
        (page === "listagem" ||
          page === "rendas" ||
          page === "despesas" ||
          page === "cadastro-gasto-previsto") && (
        <Notice tone="success">{success}</Notice>
      )}

      {children}

      <footer>
        FinancYou <span aria-hidden="true">·</span> Organização que faz bem.
      </footer>
    </main>
  );
}
