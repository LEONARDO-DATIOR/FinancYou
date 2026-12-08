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
  const {
    Nome,
    Motivo,
    Data,
    Previsto,
    Valor,
    FormaDePagamento,
    CategoriaID,
    GastoPrevistoID,
    RendaID,
  } = input ?? {};
  const parsedValue = Number(Valor);
  const parsedCategoryId = Number(CategoriaID);
  const parsedGastoPrevistoId =
    GastoPrevistoID == null || GastoPrevistoID === ""
      ? null
      : Number(GastoPrevistoID);
  const parsedRendaId =
    RendaID == null || RendaID === "" ? null : Number(RendaID);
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
    (parsedRendaId !== null &&
      (!Number.isInteger(parsedRendaId) || parsedRendaId <= 0)) ||
    (Previsto &&
      (!Number.isInteger(parsedGastoPrevistoId) ||
        parsedGastoPrevistoId <= 0)) ||
    (!Previsto && parsedGastoPrevistoId !== null) ||
    !Number.isFinite(parsedValue) ||
    parsedValue <= 0
  ) {
    throw new AppError(
      400,
      "Informe o nome, o motivo, uma data válida, uma forma de pagamento válida, uma categoria válida e um valor maior que zero; para despesa prevista, selecione um gasto previsto.",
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
      RendaID: parsedRendaId,
      RendaPendente: parsedRendaId === null,
      Valor: parsedValue,
      GastoPrevistoID: parsedGastoPrevistoId,
    });
  } catch (error) {
    if (error.code === "P0002") {
      throw new AppError(404, "Gasto previsto não encontrado.");
    }
    if (error.code === "23514") {
      throw new AppError(
        409,
        "Saldo insuficiente na renda ou no gasto previsto para esse valor.",
      );
    }
    if (error.code === "23503") {
      throw new AppError(
        400,
        "A renda, categoria ou gasto previsto selecionado não existe.",
      );
    }
    throw new AppError(500, "Não foi possível cadastrar a despesa.", error);
  }
}

async function update(id, input) {
  const parsedID = Number(id);
  const { Nome, Motivo, Data, Valor, FormaDePagamento, CategoriaID, RendaID } =
    input ?? {};
  const parsedValue = Number(Valor);
  const parsedCategoryId = Number(CategoriaID);
  const parsedRendaId =
    RendaID == null || RendaID === "" ? null : Number(RendaID);
  const formasValidas = [
    "Credito",
    "Debito",
    "Dinheiro",
    "Pix",
    "Boleto",
    "Outros",
  ];

  if (
    !Number.isInteger(parsedID) ||
    parsedID <= 0 ||
    typeof Nome !== "string" ||
    !Nome.trim() ||
    typeof Motivo !== "string" ||
    !Motivo.trim() ||
    typeof Data !== "string" ||
    !isValidDate(Data) ||
    !formasValidas.includes(FormaDePagamento) ||
    !Number.isInteger(parsedCategoryId) ||
    parsedCategoryId <= 0 ||
    (parsedRendaId !== null &&
      (!Number.isInteger(parsedRendaId) || parsedRendaId <= 0)) ||
    !Number.isFinite(parsedValue) ||
    parsedValue <= 0
  ) {
    throw new AppError(
      400,
      "Informe um ID válido, nome, motivo, data, forma de pagamento, categoria e valor maior que zero.",
    );
  }

  try {
    return await despesaRepository.update(parsedID, {
      Nome: Nome.trim(),
      Motivo: Motivo.trim(),
      Data,
      FormaDePagamento,
      CategoriaID: parsedCategoryId,
      RendaID: parsedRendaId,
      Valor: parsedValue,
    });
  } catch (error) {
    if (error.code === "P0002") {
      throw new AppError(404, "Despesa ou gasto previsto não encontrado.");
    }
    if (error.code === "23514") {
      throw new AppError(
        409,
        "O valor não pode ser aplicado ao saldo restante da renda ou do gasto previsto.",
      );
    }
    if (error.code === "23503") {
      throw new AppError(400, "A renda ou categoria selecionada não existe.");
    }
    throw new AppError(500, "Não foi possível atualizar a despesa.", error);
  }
}

async function remove(id, input) {
  const parsedID = Number(id);
  const confirmationName = input?.Nome;

  if (
    !Number.isInteger(parsedID) ||
    parsedID <= 0 ||
    typeof confirmationName !== "string"
  ) {
    throw new AppError(400, "Informe o nome da despesa para confirmar.");
  }

  try {
    const despesa = await despesaRepository.findById(parsedID);
    if (!despesa) throw new AppError(404, "Despesa não encontrada.");
    if (confirmationName.trim() !== despesa.Nome) {
      throw new AppError(
        409,
        "O nome informado não corresponde à despesa selecionada.",
      );
    }
    const removed = await despesaRepository.remove(parsedID);
    if (!removed) throw new AppError(404, "Despesa não encontrada.");
  } catch (error) {
    if (error instanceof AppError) throw error;
    if (error.code === "23503") {
      throw new AppError(
        409,
        "A despesa está vinculada a outros dados e não pode ser excluída.",
      );
    }
    throw new AppError(500, "Não foi possível excluir a despesa.", error);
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

module.exports = { list, create, update, remove };
