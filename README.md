# FinancYou

Aplicação simples para consultar e cadastrar rendas, despesas e gastos previstos, com API em Node.js/Express, interface em React e banco PostgreSQL no Supabase.

## Requisitos

- Node.js 20.19+ ou 22.12+
- Um projeto no [Supabase](https://supabase.com/)

## Configuração

1. Instale as dependências na raiz e no front-end:

   ```bash
   npm install
   npm --prefix client install
   ```

2. Configure e aplique o banco com o Supabase CLI:

   ```bash
   npx supabase --workdir infra login
   npm run db:link -- --project-ref <id-do-projeto>
   npm run db:migration:up:remote
   ```

   A migration inicial em [`infra/supabase/migrations/20261214183600_initial_schema.sql`](./infra/supabase/migrations/20261214183600_initial_schema.sql) cria o schema completo, incluindo `public.gastos_previstos`. Ela também pode ser aplicada a bancos que já usam o schema anterior do projeto, pois seu SQL é idempotente; o CLI registra a versão aplicada no histórico remoto.
3. Configure `.env.development` para desenvolvimento local (`SUPABASE_URL=http://127.0.0.1:54321` e a `SERVICE_ROLE_KEY` exibida por `npm run db:start`). O `.env.production` usa os dados do projeto Supabase hospedado. Ambos são ignorados pelo Git. `npm run dev` carrega o arquivo de desenvolvimento; `npm start` carrega o de produção. A chave `service_role` fica apenas no servidor; nunca a coloque no React nem em variáveis `VITE_*`.
4. Inicie a API e o front-end:

   ```bash
   npm run dev
   ```

5. Acesse o endereço informado pelo Vite (normalmente `http://localhost:5173`). A API fica disponível em `http://localhost:3001`.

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

## Migrations do banco

O Supabase CLI está instalado como dependência de desenvolvimento e configurado em [`infra/supabase/`](./infra/supabase/). As migrations ficam em [`infra/supabase/migrations/`](./infra/supabase/migrations/) e são versionadas pelo histórico do Supabase.

- A stack local inteira é iniciada pelo CLI (`npm run db:start`), que gerencia os containers Docker conforme `infra/supabase/config.jsonc`; não usamos um `compose.yaml` separado para evitar duplicar a configuração do Supabase.
- URLs locais padrão: API REST em `http://127.0.0.1:54321`, Postgres em `127.0.0.1:54322`, Studio em `http://127.0.0.1:54323` e Mailpit em `http://127.0.0.1:54324`.
- Para apontar a aplicação para o Supabase local, configure no `.env` `SUPABASE_URL=http://127.0.0.1:54321` e `SUPABASE_SERVICE_ROLE_KEY` com a chave `SERVICE_ROLE_KEY` exibida pelo CLI. Não versione o `.env`.
- Criar uma migration: `npm run db:migration:new -- adicionar_campo`.
- Aplicar migrations pendentes no banco local: `npm run db:migration:up` (inicie os serviços com `npm run db:start`; requer Docker).
- Aplicar migrations pendentes no projeto remoto vinculado: `npm run db:migration:up:remote`.
- Alternativamente, usar o comando de publicação do CLI no banco remoto: `npm run db:push`.
- Encerrar os serviços locais: `npm run db:stop`.

O fluxo remoto requer autenticação (`npx supabase --workdir infra login`) e vínculo do projeto (`npm run db:link -- --project-ref <id-do-projeto>`). Ao aplicar a migration inicial em um banco existente, despesas sem renda vinculada serão marcadas como pendentes de renda, e as funções transacionais de cadastro e alteração de despesas serão atualizadas.

## Segurança

Arquivos `.env` e credenciais locais são ignorados pelo Git. O backend usa a chave `service_role`, que contorna as políticas RLS; portanto, não exponha essa chave e proteja a API com autenticação e autorização antes de disponibilizar o app publicamente. A interface e a API neste exemplo não implementam login.
