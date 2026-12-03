const tipoService = require("../services/tipoService");

async function list(_request, response) {
  const tipos = await tipoService.list();
  return response.json(tipos);
}

module.exports = { list };
