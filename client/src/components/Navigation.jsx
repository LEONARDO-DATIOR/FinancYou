const links = [
  { path: "/", page: "inicio", label: "Início" },
  { path: "/cadastro", page: "cadastro", label: "Cadastrar renda" },
  {
    path: "/cadastro-despesa",
    page: "cadastro-despesa",
    label: "Cadastrar despesa",
  },
  {
    path: "/cadastro-gasto-previsto",
    page: "cadastro-gasto-previsto",
    label: "Gasto previsto",
  },
  { path: "/listagem", page: "listagem", label: "Listagem" },
];

export default function Navigation({ page, navigate }) {
  return (
    <nav className="main-nav" aria-label="Navegação principal">
      {links.map((link) => (
        <a
          key={link.path}
          className={page === link.page ? "active" : ""}
          href={link.path}
          onClick={(event) => navigate(event, link.path)}
          aria-current={page === link.page ? "page" : undefined}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
