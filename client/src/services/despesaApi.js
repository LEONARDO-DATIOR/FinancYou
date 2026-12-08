async function request(path, options) {
  const response = await fetch(path, options);
  if (response.status === 204) return null;
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Não foi possível concluir a operação.");
  }

  return result;
}

export function fetchCategorias() {
  return request("/api/categorias");
}

export function createCategoria(categoria) {
  return request("/api/categorias", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...categoria,
      TipoID: Number(categoria.TipoID),
      Importancia: Number(categoria.Importancia),
    }),
  });
}

export function fetchDespesas() {
  return request("/api/despesas");
}

export function createDespesa(despesa) {
  return request("/api/despesas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...despesa,
      CategoriaID: Number(despesa.CategoriaID),
      RendaID: despesa.RendaID ? Number(despesa.RendaID) : null,
      RendaPendente: !despesa.RendaID,
      Valor: Number(despesa.Valor),
      GastoPrevistoID: despesa.Previsto
        ? Number(despesa.GastoPrevistoID)
        : null,
    }),
  });
}

export function updateDespesa(id, despesa) {
  return request(`/api/despesas/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      Nome: despesa.Nome,
      Motivo: despesa.Motivo,
      Data: despesa.Data,
      FormaDePagamento: despesa.FormaDePagamento,
      CategoriaID: Number(despesa.CategoriaID),
      RendaID: despesa.RendaID ? Number(despesa.RendaID) : null,
      Valor: Number(despesa.Valor),
    }),
  });
}

export function deleteDespesa(id, confirmation) {
  return request(`/api/despesas/${id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(confirmation),
  });
}
