# FinancYou

Aplicação simples para consultar e cadastrar rendas, despesas e gastos previstos, com API em Node.js/Express, interface em React e banco PostgreSQL no Supabase.

## Requisitos

- Node.js 20.19+ ou 22.12+
- Um projeto no [Supabase](https://supabase.com/)

## Configuração

1. No SQL Editor do Supabase, execute o conteúdo de [`supabase/schema.sql`](./supabase/schema.sql) para criar as tabelas da aplicação, incluindo `public.gastos_previstos`. Se o banco já estiver configurado, execute o script novamente para aplicar alterações idempotentes ao schema.
2. Na raiz do projeto, crie seu arquivo de ambiente a partir do exemplo:

   ```bash
   cp .env.example .env
   ```

3. Preencha `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` no `.env`, usando os dados do projeto Supabase. A chave `service_role` fica apenas no servidor; nunca a coloque no React nem em variáveis `VITE_*`.
4. Instale as dependências e inicie a API e o front-end:

   ```bash
   npm install
   npm --prefix client install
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
- `POST /api/despesas` aceita `GastoPrevistoID` quando `Previsto` for `true`. A despesa e o abatimento do gasto previsto são gravados atomicamente; o valor informado reduz `ValorPendente` e uma parcela é descontada. A última parcela precisa quitar o saldo restante.
- `PATCH /api/despesas/:id` atualiza nome, motivo, data, forma de pagamento, categoria e valor. Para despesas vinculadas a um gasto previsto, o saldo pendente é recalculado na mesma transação; o vínculo não pode ser alterado, e o valor não pode ser editado quando o gasto previsto já foi finalizado.

Para habilitar as alterações de despesas vinculadas, execute novamente [`supabase/schema.sql`](./supabase/schema.sql) no SQL Editor do Supabase para criar a função transacional `public.atualizar_despesa`.

## Segurança

Arquivos `.env` e credenciais locais são ignorados pelo Git. O backend usa a chave `service_role`, que contorna as políticas RLS; portanto, não exponha essa chave e proteja a API com autenticação e autorização antes de disponibilizar o app publicamente. A interface e a API neste exemplo não implementam login.
