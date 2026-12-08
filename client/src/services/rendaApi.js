async function request(path, options) {
  const response = await fetch(path, options);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Não foi possível concluir a operação.");
  }

  return result;
}

export function fetchRendas() {
  return request("/api/rendas");
}

export function createRenda(renda) {
  return request("/api/rendas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...renda, Valor: Number(renda.Valor) }),
  });
}

export function updateRenda(id, renda) {
  return request(`/api/rendas/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...renda, Valor: Number(renda.Valor) }),
  });
}
