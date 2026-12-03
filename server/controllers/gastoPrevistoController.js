const gastoPrevistoService = require("../services/gastoPrevistoService");

async function list(_request, response) {
  const gastosPrevistos = await gastoPrevistoService.list();
  return response.json(gastosPrevistos);
}

async function create(request, response) {
  const gastoPrevisto = await gastoPrevistoService.create(request.body);
  return response.status(201).json(gastoPrevisto);
}

module.exports = { list, create };
