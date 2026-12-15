const { readdir, readFile } = require("node:fs/promises");
const path = require("node:path");
const dotenv = require("dotenv");
const { Pool } = require("pg");

const environmentFilePath = path.resolve(__dirname, "../.env.development");
const { error: environmentError } = dotenv.config({
  path: environmentFilePath,
});

if (environmentError) throw environmentError;
if (!process.env.DATABASE_URL) {
  throw new Error("Configure DATABASE_URL no arquivo .env.development.");
}

const migrationsDirectory = path.resolve(
  __dirname,
  "../infra/supabase/migrations",
);

async function migrate() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });

  try {
    const client = await pool.connect();
    try {
      await client.query(`
        CREATE TABLE IF NOT EXISTS public.financyou_schema_migrations (
          version TEXT PRIMARY KEY,
          applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `);

      const appliedMigrations = new Set(
        (
          await client.query(
            "SELECT version FROM public.financyou_schema_migrations",
          )
        ).rows.map((row) => row.version),
      );
      const migrationFiles = (await readdir(migrationsDirectory))
        .filter((file) => file.endsWith(".sql"))
        .sort();
      let pendingMigrations = 0;

      for (const migrationFile of migrationFiles) {
        if (appliedMigrations.has(migrationFile)) continue;

        pendingMigrations += 1;
        const sql = await readFile(
          path.join(migrationsDirectory, migrationFile),
          "utf8",
        );
        await client.query("BEGIN");
        try {
          await client.query(sql);
          await client.query(
            "INSERT INTO public.financyou_schema_migrations (version) VALUES ($1)",
            [migrationFile],
          );
          await client.query("COMMIT");
        } catch (migrationError) {
          await client.query("ROLLBACK");
          throw migrationError;
        }
        console.log(`Applied local migration: ${migrationFile}`);
      }

      if (pendingMigrations === 0) {
        console.log("Local database is up to date.");
      }
    } finally {
      client.release();
    }
  } finally {
    await pool.end();
  }
}

migrate().catch((error) => {
  console.error("Failed to apply local database migrations:", error);
  process.exitCode = 1;
});
