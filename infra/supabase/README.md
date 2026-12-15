# Supabase

This directory holds the Supabase CLI configuration and database migrations used by the hosted project. Local development runs a single PostgreSQL container from `infra/postgres.compose.yaml` and applies these PostgreSQL migrations directly. Commit the configuration and migrations, but leave out local CLI state such as `.temp/` and any file with secrets, like `functions/.env`.

Run `supabase --help` to see what the CLI can do, or read the [local development guide](https://supabase.com/docs/guides/local-development).

[Supabase](https://supabase.com) is an open source Postgres development platform.
