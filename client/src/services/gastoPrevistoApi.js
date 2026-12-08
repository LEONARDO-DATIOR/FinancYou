async function request(path, options) {
  const response = await fetch(path, options);
  if (response.status === 204) return null;
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Não foi possível concluir a operação.");
  }

  return result;
}

export function fetchGastosPrevistos() {
  return request("/api/gastos-previstos");
}

export function createGastoPrevisto(gastoPrevisto) {
  return request("/api/gastos-previstos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...gastoPrevisto,
      ValorTotal: Number(gastoPrevisto.ValorTotal),
      ValorParcela: Number(gastoPrevisto.ValorParcela),
      TipoID: Number(gastoPrevisto.TipoID),
      Parcelas: gastoPrevisto.TodoMes ? Number(gastoPrevisto.Parcelas) : 1,
      DiaCobrancaMensal: gastoPrevisto.TodoMes
        ? Number(gastoPrevisto.DiaCobrancaMensal)
        : null,
    }),
  });
}

export function updateGastoPrevistoFinalizado(id, Finalizado) {
  return request(`/api/gastos-previstos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ Finalizado }),
  });
}

export function deleteGastoPrevisto(id, confirmation) {
  return request(`/api/gastos-previstos/${id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(confirmation),
  });
}
