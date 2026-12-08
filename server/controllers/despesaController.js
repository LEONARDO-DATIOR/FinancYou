const despesaService = require("../services/despesaService");

async function list(_request, response) {
  const despesas = await despesaService.list();
  return response.json(despesas);
}

async function create(request, response) {
  const despesa = await despesaService.create(request.body);
  return response.status(201).json(despesa);
}

async function update(request, response) {
  const despesa = await despesaService.update(request.params.id, request.body);
  return response.json(despesa);
}

module.exports = { list, create, update };
