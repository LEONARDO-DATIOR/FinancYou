const rendaRepository = require("../repositories/rendaRepository");
const AppError = require("../utils/AppError");

async function list() {
  try {
    return await rendaRepository.findAll();
  } catch (error) {
    throw new AppError(500, "Não foi possível carregar as rendas.", error);
  }
}

async function create(input) {
  const { TipoDeRenda, Nome, Data } = input ?? {};
  const parsedValue = Number(input?.ValorRecebido ?? input?.Valor);

  if (
    typeof TipoDeRenda !== "string" ||
    !TipoDeRenda.trim() ||
    typeof Nome !== "string" ||
    !Nome.trim() ||
    typeof Data !== "string" ||
    !isValidDate(Data) ||
    !Number.isFinite(parsedValue) ||
    parsedValue <= 0
  ) {
    throw new AppError(
      400,
      "Informe o tipo, o nome, uma data válida e um valor maior que zero.",
    );
  }

  try {
    return await rendaRepository.create({
      TipoDeRenda: TipoDeRenda.trim(),
      Nome: Nome.trim(),
      Data,
      ValorRecebido: parsedValue,
    });
  } catch (error) {
    throw new AppError(500, "Não foi possível cadastrar a renda.", error);
  }
}

async function update(id, input) {
  const parsedID = Number(id);
  const { TipoDeRenda, Nome, Data } = input ?? {};
  const parsedValue = Number(input?.ValorRecebido ?? input?.Valor);

  if (
    !Number.isInteger(parsedID) ||
    parsedID <= 0 ||
    typeof TipoDeRenda !== "string" ||
    !TipoDeRenda.trim() ||
    typeof Nome !== "string" ||
    !Nome.trim() ||
    typeof Data !== "string" ||
    !isValidDate(Data) ||
    !Number.isFinite(parsedValue) ||
    parsedValue <= 0
  ) {
    throw new AppError(
      400,
      "Informe um ID válido, o tipo, o nome, uma data válida e um valor maior que zero.",
    );
  }

  try {
    const updated = await rendaRepository.update(parsedID, {
      TipoDeRenda: TipoDeRenda.trim(),
      Nome: Nome.trim(),
      Data,
      ValorRecebido: parsedValue,
    });
    if (!updated) {
      throw new AppError(404, "Renda não encontrada.");
    }
    return updated;
  } catch (error) {
    if (error instanceof AppError) throw error;
    if (error.code === "23514") {
      throw new AppError(
        409,
        "O valor recebido não pode ser menor que o total já gasto desta renda.",
      );
    }
    throw new AppError(500, "Não foi possível atualizar a renda.", error);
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
    throw new AppError(400, "Informe o nome da renda para confirmar.");
  }

  try {
    const renda = await rendaRepository.findById(parsedID);
    if (!renda) throw new AppError(404, "Renda não encontrada.");
    if (confirmationName.trim() !== renda.Nome) {
      throw new AppError(
        409,
        "O nome informado não corresponde à renda selecionada.",
      );
    }
    await rendaRepository.remove(parsedID);
  } catch (error) {
    if (error instanceof AppError) throw error;
    if (error.code === "23503") {
      throw new AppError(
        409,
        "Esta renda está vinculada a despesas. Altere essas despesas para outra renda ou marque-as como pendentes antes de excluí-la.",
      );
    }
    throw new AppError(500, "Não foi possível excluir a renda.", error);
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
