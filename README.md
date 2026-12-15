# FinancYou

Aplicação simples para consultar e cadastrar rendas, despesas e gastos previstos, com API em Node.js/Express, interface em React, PostgreSQL no desenvolvimento local e Supabase em produção.

## Requisitos

- Node.js 20.19+ ou 22.12+
- Docker com Docker Compose
- Um projeto no [Supabase](https://supabase.com/) para produção

## Configuração

1. Instale as dependências na raiz e no front-end:

   ```bash
   npm install
   npm --prefix client install
   ```

2. (Opcional, para produção) Configure o projeto Supabase hospedado e aplique as migrations:

   ```bash
   npx supabase --workdir infra login
   npx supabase --workdir infra link --project-ref <id-do-projeto>
   npm run db:migration:up:remote
   ```

   A migration inicial em [`infra/supabase/migrations/20261214183600_initial_schema.sql`](./infra/supabase/migrations/20261214183600_initial_schema.sql) cria o schema completo, incluindo `public.gastos_previstos`. Ela também pode ser aplicada a bancos que já usam o schema anterior do projeto, pois seu SQL é idempotente; o CLI registra a versão aplicada no histórico remoto.
3. Configure `.env.development` com `DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:54322/postgres`. Para produção, configure `.env.production` com `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` do projeto hospedado. Ambos são ignorados pelo Git. `npm run dev` usa PostgreSQL direto; `npm start` usa o cliente Supabase. A chave `service_role` fica apenas no servidor; nunca a coloque no React nem em variáveis `VITE_*`.
4. Inicie o banco local e aplique as migrations:

   ```bash
   npm run db:start
   npm run db:migration:up
   ```

5. Inicie a API e o front-end:

   ```bash
   npm run dev
   ```

   A API fica disponível em `http://localhost:3001`; acesse o endereço informado pelo Vite (normalmente `http://localhost:5173`). O container continua sendo iniciado separadamente com `npm run db:start`.

## API

- `GET /api/rendas` lista as rendas, ordenadas da mais recente para a mais antiga.
- `POST /api/rendas` cadastra uma renda. Envie JSON com `TipoDeRenda`, `Nome`, `Data` (formato `AAAA-MM-DD`) e `Valor` (maior que zero). O `ID` é gerado pelo banco.
- `PATCH /api/rendas/:id` atualiza os mesmos campos de uma renda.
- `GET /api/tipos` lista os tipos gerais de categoria disponíveis.
- `GET /api/gastos-previstos` lista os gastos previstos, incluindo `ValorParcela`, `ValorPendente` e `ParcelasPendentes`.
- `POST /api/gastos-previstos` cadastra um gasto previsto. Envie `Nome`, `Motivo`, `ValorTotal`, `ValorParcela`, `TipoID`, `TodoMes`, `Parcelas` (inteiro maior que zero), `ValorFixo`, `DiaCobrancaMensal` (de 1 a 31, obrigatório se `TodoMes` for `true`) e `FormaDePagamento` (`Credito`, `Debito`, `Dinheiro`, `Pix`, `Boleto` ou `Outros`). Se `TodoMes` for `true`, o total é calculado por `ValorParcela × Parcelas`; caso contrário, `ValorParcela` corresponde a `ValorTotal`. Os campos pendentes começam iguais ao total e ao número de parcelas.
- `PATCH /api/gastos-previstos/:id` atualiza `Finalizado` (`true` ou `false`). Ao finalizar, o sistema zera o valor e as parcelas pendentes; ao reabrir, restaura os valores originais.
- `POST /api/despesas` aceita `RendaID` opcional e `GastoPrevistoID` quando `Previsto` for `true`. Se `RendaID` não for informado, a despesa fica marcada como pendente de renda. A despesa e o abatimento do gasto previsto são gravados atomicamente; o valor informado reduz `ValorPendente` e uma parcela é descontada. A última parcela precisa quitar o saldo restante.
- `PATCH /api/despesas/:id` atualiza nome, motivo, data, forma de pagamento, categoria, renda referente e valor. Envie `RendaID: null` para deixar a despesa pendente de renda. Para despesas vinculadas a um gasto previsto, o saldo pendente é recalculado na mesma transação; o vínculo com o gasto previsto não pode ser alterado, e o valor não pode ser editado quando o gasto previsto já foi finalizado.

## Banco de dados e migrations

O desenvolvimento local usa um único container PostgreSQL, definido em [`infra/postgres.compose.yaml`](./infra/postgres.compose.yaml). O servidor acessa esse banco com `pg`; em produção, usa Supabase via `supabase-js`. As migrations ficam em [`infra/supabase/migrations/`](./infra/supabase/migrations/) e são aplicadas localmente pelo runner do projeto.

- PostgreSQL local fica disponível em `127.0.0.1:54322`. `npm run db:stop` remove o container, mas preserva o volume de dados.
- Criar uma migration: `npm run db:migration:new -- adicionar_campo`.
- Aplicar migrations pendentes no banco local: `npm run db:migration:up` (inicie o PostgreSQL com `npm run db:start`; requer Docker).
- Aplicar migrations pendentes no projeto remoto vinculado: `npm run db:migration:up:remote`.
- Abrir um shell PostgreSQL: `npm run db:open`.

O runner local registra as migrations aplicadas em `public.financyou_schema_migrations`; no banco remoto, o histórico continua sendo gerenciado pelo Supabase. O fluxo remoto requer autenticação (`npx supabase --workdir infra login`) e vínculo do projeto (`npx supabase --workdir infra link --project-ref <id-do-projeto>`).

## Segurança

Arquivos `.env` e credenciais locais são ignorados pelo Git. Em produção, o backend usa a chave `service_role`, que contorna as políticas RLS; portanto, não exponha essa chave e proteja a API com autenticação e autorização antes de disponibilizar o app publicamente. A interface e a API neste exemplo não implementam login.
