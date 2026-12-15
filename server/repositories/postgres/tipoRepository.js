const postgres = require("../../config/postgres");

async function findAll() {
  const { rows } = await postgres.query(
    'SELECT "ID","Codigo","Nome" FROM public.tipo ORDER BY "ID" ASC',
  );
  return rows;
}

async function existsById(id) {
  const { rowCount } = await postgres.query(
    'SELECT 1 FROM public.tipo WHERE "ID" = $1',
    [id],
  );
  return rowCount > 0;
}

module.exports = { findAll, existsById };
