const postgres = require("../../config/postgres");

const despesaFields =
  '"ID","Nome","Motivo","Data","Previsto","FormaDePagamento","CategoriaID","Valor","GastoPrevistoID","RendaID","RendaPendente"';

async function findAll() {
  const { rows } = await postgres.query(
    `SELECT ${despesaFields}
     FROM public.despesa
     ORDER BY "Data" DESC, "ID" DESC`,
  );
  return rows;
}

async function create(despesa) {
  if (despesa.GastoPrevistoID) {
    const { rows } = await postgres.query(
      "SELECT public.registrar_despesa_prevista($1, $2, $3, $4, $5, $6, $7, $8) AS result",
      [
        despesa.GastoPrevistoID,
        despesa.Nome,
        despesa.Motivo,
        despesa.Data,
        despesa.FormaDePagamento,
        despesa.CategoriaID,
        despesa.RendaID,
        despesa.Valor,
      ],
    );
    return rows[0].result;
  }

  const { rows } = await postgres.query(
    `INSERT INTO public.despesa (
       "Nome","Motivo","Data","Previsto","FormaDePagamento","CategoriaID",
       "Valor","GastoPrevistoID","RendaID","RendaPendente"
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING ${despesaFields}`,
    [
      despesa.Nome,
      despesa.Motivo,
      despesa.Data,
      despesa.Previsto,
      despesa.FormaDePagamento,
      despesa.CategoriaID,
      despesa.Valor,
      despesa.GastoPrevistoID,
      despesa.RendaID,
      despesa.RendaPendente,
    ],
  );
  return rows[0];
}

async function update(id, despesa) {
  const { rows } = await postgres.query(
    "SELECT public.atualizar_despesa($1, $2, $3, $4, $5, $6, $7, $8) AS result",
    [
      id,
      despesa.Nome,
      despesa.Motivo,
      despesa.Data,
      despesa.FormaDePagamento,
      despesa.CategoriaID,
      despesa.RendaID,
      despesa.Valor,
    ],
  );
  return rows[0].result;
}

async function findById(id) {
  const { rows } = await postgres.query(
    `SELECT ${despesaFields}
     FROM public.despesa
     WHERE "ID" = $1`,
    [id],
  );
  return rows[0] ?? null;
}

async function remove(id) {
  const { rows } = await postgres.query(
    'SELECT "ID","GastoPrevistoID" FROM public.despesa WHERE "ID" = $1',
    [id],
  );
  if (!rows[0]) return false;

  if (rows[0].GastoPrevistoID !== null) {
    await postgres.query("SELECT public.remover_despesa($1)", [id]);
  } else {
    await postgres.query('DELETE FROM public.despesa WHERE "ID" = $1', [id]);
  }
  return true;
}

module.exports = { findAll, create, update, findById, remove };
