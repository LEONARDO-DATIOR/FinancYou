async function request(path) {
  const response = await fetch(path);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Não foi possível concluir a operação.");
  }

  return result;
}

export function fetchTipos() {
  return request("/api/tipos");
}
