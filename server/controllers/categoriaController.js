const categoriaService = require("../services/categoriaService");

async function list(_request, response) {
  const categorias = await categoriaService.list();
  return response.json(categorias);
}

async function create(request, response) {
  const categoria = await categoriaService.create(request.body);
  return response.status(201).json(categoria);
}

module.exports = { list, create };
