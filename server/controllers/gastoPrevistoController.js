const gastoPrevistoService = require("../services/gastoPrevistoService");

async function list(_request, response) {
  const gastosPrevistos = await gastoPrevistoService.list();
  return response.json(gastosPrevistos);
}

async function create(request, response) {
  const gastoPrevisto = await gastoPrevistoService.create(request.body);
  return response.status(201).json(gastoPrevisto);
}

async function updateFinalizado(request, response) {
  const gastoPrevisto = await gastoPrevistoService.updateFinalizado(
    request.params.id,
    request.body,
  );
  return response.json(gastoPrevisto);
}

async function remove(request, response) {
  await gastoPrevistoService.remove(request.params.id, request.body);
  return response.status(204).send();
}

module.exports = { list, create, updateFinalizado, remove };
