const despesaRepository = require("../repositories/despesaRepository");
const AppError = require("../utils/AppError");

async function list() {
  try {
    return await despesaRepository.findAll();
  } catch (error) {
    throw new AppError(500, "Não foi possível carregar as despesas.", error);
  }
}

async function create(input) {
  const { Nome, Motivo, Data, Previsto, Valor, FormaDePagamento, CategoriaID } =
    input ?? {};
  const parsedValue = Number(Valor);
  const parsedCategoryId = Number(CategoriaID);
  const formasValidas = [
    "Credito",
    "Debito",
    "Dinheiro",
    "Pix",
    "Boleto",
    "Outros",
  ];

  if (
    typeof Nome !== "string" ||
    !Nome.trim() ||
    typeof Motivo !== "string" ||
    !Motivo.trim() ||
    typeof Data !== "string" ||
    !isValidDate(Data) ||
    typeof Previsto !== "boolean" ||
    !formasValidas.includes(FormaDePagamento) ||
    !Number.isInteger(parsedCategoryId) ||
    parsedCategoryId <= 0 ||
    !Number.isFinite(parsedValue) ||
    parsedValue <= 0
  ) {
    throw new AppError(
      400,
      "Informe o nome, o motivo, uma data válida, se é prevista, uma forma de pagamento válida, uma categoria válida e um valor maior que zero.",
    );
  }

  try {
    return await despesaRepository.create({
      Nome: Nome.trim(),
      Motivo: Motivo.trim(),
      Data,
      Previsto,
      FormaDePagamento,
      CategoriaID: parsedCategoryId,
      Valor: parsedValue,
    });
  } catch (error) {
    throw new AppError(500, "Não foi possível cadastrar a despesa.", error);
  }
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

module.exports = { list, create };
