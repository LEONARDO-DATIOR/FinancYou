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
    TipoID,
    TodoMes,
    Parcelas,
    ValorFixo,
    DiaCobrancaMensal,
    FormaDePagamento,
  } = input ?? {};
  const parsedValue = Number(ValorTotal);
  const parsedTypeId = Number(TipoID);
  const parsedInstallments = Number(Parcelas);
  const parsedBillingDay =
    DiaCobrancaMensal == null ? null : Number(DiaCobrancaMensal);

  if (
    typeof Nome !== "string" ||
    !Nome.trim() ||
    typeof Motivo !== "string" ||
    !Motivo.trim() ||
    !Number.isFinite(parsedValue) ||
    parsedValue <= 0 ||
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
      "Informe nome, motivo, valor total maior que zero, tipo, recorrência, número de parcelas, valor fixo, dia de cobrança válido (obrigatório se recorrente) e forma de pagamento válida.",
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
      TipoID: parsedTypeId,
      TodoMes,
      Parcelas: parsedInstallments,
      ValorFixo,
      DiaCobrancaMensal: parsedBillingDay,
      FormaDePagamento,
    });
  } catch (error) {
    throw new AppError(500, "Não foi possível cadastrar o gasto previsto.", error);
  }
}

module.exports = { list, create };
