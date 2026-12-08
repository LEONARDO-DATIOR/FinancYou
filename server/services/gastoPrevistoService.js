const gastoPrevistoRepository = require("../repositories/gastoPrevistoRepository");
const tipoRepository = require("../repositories/tipoRepository");
const AppError = require("../utils/AppError");

const formasValidas = [
  "Credito",
  "Debito",
  "Dinheiro",
  "Pix",
  "Boleto",
  "Outros",
];

async function list() {
  try {
    return await gastoPrevistoRepository.findAll();
  } catch (error) {
    throw new AppError(500, "Não foi possível carregar os gastos previstos.", error);
  }
}

async function create(input) {
  const {
    Nome,
    Motivo,
    ValorTotal,
    ValorParcela,
    TipoID,
    TodoMes,
    Parcelas,
    ValorFixo,
    DiaCobrancaMensal,
    FormaDePagamento,
  } = input ?? {};
  const parsedTypeId = Number(TipoID);
  const parsedInstallments = Number(Parcelas);
  const parsedInstallmentValue =
    TodoMes === true ? Number(ValorParcela) : Number(ValorTotal);
  const parsedValue =
    TodoMes === true
      ? (Math.round(parsedInstallmentValue * 100) * parsedInstallments) / 100
      : Number(ValorTotal);
  const maxAmount = 9999999999.99;
  const parsedBillingDay =
    DiaCobrancaMensal == null ? null : Number(DiaCobrancaMensal);

  if (
    typeof Nome !== "string" ||
    !Nome.trim() ||
    typeof Motivo !== "string" ||
    !Motivo.trim() ||
    !Number.isFinite(parsedValue) ||
    parsedValue <= 0 ||
    parsedValue > maxAmount ||
    !Number.isFinite(parsedInstallmentValue) ||
    parsedInstallmentValue <= 0 ||
    parsedInstallmentValue > maxAmount ||
    !Number.isInteger(parsedTypeId) ||
    parsedTypeId <= 0 ||
    typeof TodoMes !== "boolean" ||
    !Number.isInteger(parsedInstallments) ||
    parsedInstallments <= 0 ||
    typeof ValorFixo !== "boolean" ||
    (TodoMes && parsedBillingDay === null) ||
    (parsedBillingDay !== null &&
      (!Number.isInteger(parsedBillingDay) ||
        parsedBillingDay < 1 ||
        parsedBillingDay > 31)) ||
    !formasValidas.includes(FormaDePagamento)
  ) {
    throw new AppError(
      400,
      "Informe nome, motivo, valor total ou valor da parcela válido, tipo, recorrência, número de parcelas, valor fixo, dia de cobrança válido (obrigatório se recorrente) e forma de pagamento válida.",
    );
  }

  let tipoExiste;
  try {
    tipoExiste = await tipoRepository.existsById(parsedTypeId);
  } catch (error) {
    throw new AppError(500, "Não foi possível validar o tipo do gasto previsto.", error);
  }

  if (!tipoExiste) {
    throw new AppError(400, "Selecione um tipo de gasto válido.");
  }

  try {
    return await gastoPrevistoRepository.create({
      Nome: Nome.trim(),
      Motivo: Motivo.trim(),
      ValorTotal: parsedValue,
      ValorParcela: parsedInstallmentValue,
      ValorPendente: parsedValue,
      TipoID: parsedTypeId,
      TodoMes,
      Parcelas: TodoMes ? parsedInstallments : 1,
      ParcelasPendentes: TodoMes ? parsedInstallments : 1,
      ValorFixo,
      Finalizado: false,
      DiaCobrancaMensal: parsedBillingDay,
      FormaDePagamento,
    });
  } catch (error) {
    throw new AppError(500, "Não foi possível cadastrar o gasto previsto.", error);
  }
}

async function updateFinalizado(id, input) {
  const parsedId = Number(id);
  const { Finalizado } = input ?? {};

  if (!Number.isInteger(parsedId) || parsedId <= 0 || typeof Finalizado !== "boolean") {
    throw new AppError(400, "Informe um gasto previsto e um status de finalização válido.");
  }

  try {
    const gastoPrevisto = await gastoPrevistoRepository.updateFinalizado(
      parsedId,
      Finalizado,
    );

    if (!gastoPrevisto) {
      throw new AppError(404, "Gasto previsto não encontrado.");
    }

    return gastoPrevisto;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError(500, "Não foi possível atualizar o gasto previsto.", error);
  }
}

async function remove(id, input) {
  const parsedId = Number(id);
  const confirmationName = input?.Nome;

  if (
    !Number.isInteger(parsedId) ||
    parsedId <= 0 ||
    typeof confirmationName !== "string"
  ) {
    throw new AppError(400, "Informe o nome do gasto previsto para confirmar.");
  }

  try {
    const gastoPrevisto = await gastoPrevistoRepository.findById(parsedId);
    if (!gastoPrevisto) throw new AppError(404, "Gasto previsto não encontrado.");
    if (confirmationName.trim() !== gastoPrevisto.Nome) {
      throw new AppError(409, "O nome informado não corresponde ao gasto previsto selecionado.");
    }
    await gastoPrevistoRepository.remove(parsedId);
  } catch (error) {
    if (error instanceof AppError) throw error;
    if (error.code === "23503") {
      throw new AppError(
        409,
        "Este gasto previsto possui despesas vinculadas e não pode ser excluído.",
      );
    }
    throw new AppError(500, "Não foi possível excluir o gasto previsto.", error);
  }
}

module.exports = { list, create, updateFinalizado, remove };
