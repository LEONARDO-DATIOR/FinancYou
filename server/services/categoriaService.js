const categoriaRepository = require("../repositories/categoriaRepository");
const tipoRepository = require("../repositories/tipoRepository");
const AppError = require("../utils/AppError");

async function list() {
  try {
    const categorias = await categoriaRepository.findAll();
    return categorias;
  } catch (error) {
    throw new AppError(500, "Não foi possível carregar as categorias.", error);
  }
}

async function create(input) {
  const { Nome, TipoID, Importancia, Previsto } = input ?? {};
  const parsedTypeId = Number(TipoID);
  const parsedImportance = Number(Importancia);

  if (
    typeof Nome !== "string" ||
    !Nome.trim() ||
    !Number.isInteger(parsedTypeId) ||
    parsedTypeId <= 0 ||
    !Number.isInteger(parsedImportance) ||
    parsedImportance < 1 ||
    parsedImportance > 5 ||
    typeof Previsto !== "boolean"
  ) {
    throw new AppError(
      400,
      "Informe o nome, um tipo válido, importância entre 1 e 5 e se é prevista.",
    );
  }

  let tipoExiste;
  try {
    tipoExiste = await tipoRepository.existsById(parsedTypeId);
  } catch (error) {
    throw new AppError(500, "Não foi possível validar o tipo da categoria.", error);
  }

  if (!tipoExiste) {
    throw new AppError(400, "Selecione um tipo de categoria válido.");
  }

  try {
    return await categoriaRepository.create({
      Nome: Nome.trim(),
      TipoID: parsedTypeId,
      Importancia: parsedImportance,
      Previsto,
    });
  } catch (error) {
    throw new AppError(500, "Não foi possível cadastrar a categoria.", error);
  }
}

module.exports = { list, create };
