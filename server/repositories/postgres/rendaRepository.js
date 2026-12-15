const postgres = require("../../config/postgres");

const rendaFields =
  '"ID","TipoDeRenda","Nome","Data","ValorRecebido","ValorRestante"';

async function findAll() {
  const { rows } = await postgres.query(
    `SELECT ${rendaFields}
     FROM public.renda
     ORDER BY "Data" DESC, "ID" DESC`,
  );
  return rows;
}

async function create(renda) {
  const { rows } = await postgres.query(
    `INSERT INTO public.renda ("TipoDeRenda","Nome","Data","ValorRecebido")
     VALUES ($1, $2, $3, $4)
     RETURNING ${rendaFields}`,
    [renda.TipoDeRenda, renda.Nome, renda.Data, renda.ValorRecebido],
  );
  return rows[0];
}

async function update(id, renda) {
  const { rows } = await postgres.query(
    `UPDATE public.renda
     SET "TipoDeRenda" = $2, "Nome" = $3, "Data" = $4, "ValorRecebido" = $5
     WHERE "ID" = $1
     RETURNING ${rendaFields}`,
    [id, renda.TipoDeRenda, renda.Nome, renda.Data, renda.ValorRecebido],
  );
  return rows[0] ?? null;
}

async function findById(id) {
  const { rows } = await postgres.query(
    `SELECT ${rendaFields}
     FROM public.renda
     WHERE "ID" = $1`,
    [id],
  );
  return rows[0] ?? null;
}

async function remove(id) {
  await postgres.query('DELETE FROM public.renda WHERE "ID" = $1', [id]);
}

module.exports = { findAll, create, update, findById, remove };
