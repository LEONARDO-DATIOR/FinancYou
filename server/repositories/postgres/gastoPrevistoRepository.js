const postgres = require("../../config/postgres");

const gastoPrevistoFields =
  '"ID","Nome","Motivo","ValorTotal","ValorParcela","ValorPendente","TipoID","TodoMes","Parcelas","ParcelasPendentes","ValorFixo","Finalizado","DiaCobrancaMensal","FormaDePagamento"';

async function findAll() {
  const { rows } = await postgres.query(
    `SELECT ${gastoPrevistoFields}
     FROM public.gastos_previstos
     ORDER BY "ID" DESC`,
  );
  return rows;
}

async function create(gastoPrevisto) {
  const { rows } = await postgres.query(
    `INSERT INTO public.gastos_previstos (
       "Nome","Motivo","ValorTotal","ValorParcela","ValorPendente","TipoID",
       "TodoMes","Parcelas","ParcelasPendentes","ValorFixo","Finalizado",
       "DiaCobrancaMensal","FormaDePagamento"
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING ${gastoPrevistoFields}`,
    [
      gastoPrevisto.Nome,
      gastoPrevisto.Motivo,
      gastoPrevisto.ValorTotal,
      gastoPrevisto.ValorParcela,
      gastoPrevisto.ValorPendente,
      gastoPrevisto.TipoID,
      gastoPrevisto.TodoMes,
      gastoPrevisto.Parcelas,
      gastoPrevisto.ParcelasPendentes,
      gastoPrevisto.ValorFixo,
      gastoPrevisto.Finalizado,
      gastoPrevisto.DiaCobrancaMensal,
      gastoPrevisto.FormaDePagamento,
    ],
  );
  return rows[0];
}

async function updateFinalizado(id, Finalizado) {
  const { rows } = await postgres.query(
    "SELECT public.finalizar_gasto_previsto($1, $2) AS result",
    [id, Finalizado],
  );
  return rows[0].result;
}

async function findById(id) {
  const { rows } = await postgres.query(
    `SELECT ${gastoPrevistoFields}
     FROM public.gastos_previstos
     WHERE "ID" = $1`,
    [id],
  );
  return rows[0] ?? null;
}

async function remove(id) {
  await postgres.query(
    'DELETE FROM public.gastos_previstos WHERE "ID" = $1',
    [id],
  );
}

module.exports = { findAll, create, updateFinalizado, findById, remove };
