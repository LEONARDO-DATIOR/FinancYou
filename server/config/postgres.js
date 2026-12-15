const { Pool, types } = require("pg");

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("Configure DATABASE_URL no arquivo .env.development.");
}

const numericOids = new Set([types.builtins.INT8, types.builtins.NUMERIC]);
const postgresTypes = {
  getTypeParser(oid, format) {
    if (oid === types.builtins.DATE) return (value) => value;
    if (numericOids.has(oid)) return Number;
    return types.getTypeParser(oid, format);
  },
};

const pool = new Pool({
  connectionString,
  types: postgresTypes,
  allowExitOnIdle: true,
});

pool.on("error", (error) => {
  console.error("Erro inesperado no pool PostgreSQL:", error);
});

module.exports = pool;
