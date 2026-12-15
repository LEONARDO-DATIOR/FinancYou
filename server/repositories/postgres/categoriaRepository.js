const postgres = require("../../config/postgres");

const categoriaFields = '"ID","Nome","TipoID","Importancia","Previsto"';

async function findAll() {
  const { rows } = await postgres.query(
    `SELECT ${categoriaFields}
     FROM public.categoria
     ORDER BY "Nome" ASC, "ID" DESC`,
  );
  return rows;
}

async function create(categoria) {
  const { rows } = await postgres.query(
    `INSERT INTO public.categoria ("Nome","TipoID","Importancia","Previsto")
     VALUES ($1, $2, $3, $4)
     RETURNING ${categoriaFields}`,
    [
      categoria.Nome,
      categoria.TipoID,
      categoria.Importancia,
      categoria.Previsto,
    ],
  );
  return rows[0];
}

module.exports = { findAll, create };
