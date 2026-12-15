const links = [
  { path: "/", page: "inicio", label: "Início" },
  { path: "/rendas", page: "rendas", label: "Rendas" },
  {
    path: "/despesas",
    page: "despesas",
    label: "Despesas",
  },
  {
    path: "/cadastro-gasto-previsto",
    page: "cadastro-gasto-previsto",
    label: "Gasto previsto",
  },
  { path: "/listagem", page: "listagem", label: "Listagem" },
];

import "./Navigation.css";

export default function Navigation({ page, navigate }) {
  return (
    <nav className="main-nav" aria-label="Navegação principal">
      {links.map((link) => (
        <a
          key={link.path}
          className={
            page === link.page ||
            (page === "detalhe-renda" && link.page === "rendas")
              ? "active"
              : ""
          }
          href={link.path}
          onClick={(event) => navigate(event, link.path)}
          aria-current={
            page === link.page ||
            (page === "detalhe-renda" && link.page === "rendas")
              ? "page"
              : undefined
          }
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
