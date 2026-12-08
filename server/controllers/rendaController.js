const rendaService = require("../services/rendaService");

async function list(_request, response) {
  const rendas = await rendaService.list();
  return response.json(rendas);
}

async function create(request, response) {
  const renda = await rendaService.create(request.body);
  return response.status(201).json(renda);
}

async function update(request, response) {
  const renda = await rendaService.update(request.params.id, request.body);
  return response.json(renda);
}

async function remove(request, response) {
  await rendaService.remove(request.params.id, request.body);
  return response.status(204).send();
}

module.exports = { list, create, update, remove };
