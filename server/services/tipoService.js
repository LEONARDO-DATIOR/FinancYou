const tipoRepository = require("../repositories/tipoRepository");
const AppError = require("../utils/AppError");

async function list() {
  try {
    return await tipoRepository.findAll();
  } catch (error) {
    throw new AppError(500, "Não foi possível carregar os tipos.", error);
  }
}

module.exports = { list };
