const categoriaRepository = require("../repositories/categoriaRepository");
const AppError = require("../utils/AppError");

const tiposValidos = [
  "comida",
  "saude",
  "educacao",
  "familia",
  "casa",
  "transporte",
  "lazer",
  "outros",
];

async function list() {
  try {
    const categorias = await categoriaRepository.findAll();
    return categorias;
  } catch (error) {
    throw new AppError(500, "Não foi possível carregar as categorias.", error);
  }
}

async function create(input) {
  const { Nome, Tipo, Importancia, Previsto } = input ?? {};
  const parsedImportance = Number(Importancia);

  if (
    typeof Nome !== "string" ||
    !Nome.trim() ||
    typeof Tipo !== "string" ||
    !tiposValidos.includes(Tipo) ||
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

  try {
    return await categoriaRepository.create({
      Nome: Nome.trim(),
      Tipo,
      Importancia: parsedImportance,
      Previsto,
    });
  } catch (error) {
    throw new AppError(500, "Não foi possível cadastrar a categoria.", error);
  }
}

module.exports = { list, create };
