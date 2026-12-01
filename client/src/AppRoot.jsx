import AppShell from "./components/AppShell.jsx";
import HomePage from "./pages/HomePage.jsx";
import IncomeListPage from "./pages/IncomeListPage.jsx";
import RegisterIncomePage from "./pages/RegisterIncomePage.jsx";
import RegisterExpensePage from "./pages/RegisterExpensePage.jsx";
import { useIncomeForm } from "./hooks/useIncomeForm.js";
import { useDespesaForm } from "./hooks/useDespesaForm.js";
import { useNavigation } from "./hooks/useNavigation.js";
import { useRendas } from "./hooks/useRendas.js";
import { useDespesas } from "./hooks/useDespesas.js";

export default function AppRoot() {
  const { page, navigate, goTo } = useNavigation();
  const { rendas, loading, error, success, saving, createRenda } = useRendas();
  const {
    despesas,
    loading: loadingDespesas,
    error: despesasError,
    addDespesa,
  } = useDespesas();
  const { form, updateForm, resetForm } = useIncomeForm();
  const {
    form: despesaForm,
    categorias,
    loadingCategorias,
    saving: savingDespesa,
    error: despesaError,
    success: despesaSuccess,
    updateForm: updateDespesaForm,
    submitDespesa,
  } = useDespesaForm();

  async function submitForm(event) {
    event.preventDefault();
    const created = await createRenda(form);

    if (created) {
      resetForm();
      goTo("/listagem");
    }
  }

  async function submitExpense(event) {
    const created = await submitDespesa(event);
    if (created) addDespesa(created);
  }

  const totalRendas = rendas.reduce(
    (total, renda) => total + Number(renda.Valor),
    0,
  );
  const totalDespesas = despesas.reduce(
    (total, despesa) => total + Number(despesa.Valor),
    0,
  );
  const loadingFinanceiro = loading || loadingDespesas;

  return (
    <AppShell
      page={page}
      navigate={navigate}
      error={error || despesaError || despesasError}
      success={success || despesaSuccess}
    >
      {page === "inicio" && (
        <HomePage
          totalRendas={totalRendas}
          quantidadeRendas={rendas.length}
          totalDespesas={totalDespesas}
          quantidadeDespesas={despesas.length}
          loading={loadingFinanceiro}
          navigate={navigate}
        />
      )}
      {page === "listagem" && (
        <IncomeListPage
          rendas={rendas}
          despesas={despesas}
          loading={loadingFinanceiro}
        />
      )}
      {page === "cadastro" && (
        <RegisterIncomePage
          form={form}
          saving={saving}
          updateForm={updateForm}
          onSubmit={submitForm}
        />
      )}
      {page === "cadastro-despesa" && (
        <RegisterExpensePage
          form={despesaForm}
          categorias={categorias}
          loadingCategorias={loadingCategorias}
          saving={savingDespesa}
          updateForm={updateDespesaForm}
          onSubmit={submitExpense}
        />
      )}
    </AppShell>
  );
}
