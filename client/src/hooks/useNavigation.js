import { useEffect, useState } from "react";

function getPage(pathname = window.location.pathname) {
  if (/^\/rendas\/[^/]+$/.test(pathname)) return "detalhe-renda";
  if (pathname === "/rendas" || pathname === "/cadastro") return "rendas";
  if (pathname === "/despesas" || pathname === "/cadastro-despesa") {
    return "despesas";
  }
  if (pathname === "/cadastro-gasto-previsto") return "cadastro-gasto-previsto";
  if (pathname === "/listagem") return "listagem";
  return "inicio";
}

export function useNavigation() {
  const [page, setPage] = useState(() => getPage());
  const rendaId = window.location.pathname.match(/^\/rendas\/([^/]+)$/)?.[1];

  useEffect(() => {
    function syncPage() {
      setPage(getPage());
    }

    window.addEventListener("popstate", syncPage);
    return () => window.removeEventListener("popstate", syncPage);
  }, []);

  function goTo(path) {
    window.history.pushState({}, "", path);
    setPage(getPage(path));
    window.scrollTo(0, 0);
  }

  function navigate(event, path) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    goTo(path);
  }

  return { page, rendaId, navigate, goTo };
}
