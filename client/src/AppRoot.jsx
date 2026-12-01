import AppShell from "./components/AppShell.jsx";
import HomePage from "./pages/HomePage.jsx";
import IncomeListPage from "./pages/IncomeListPage.jsx";
import RegisterIncomePage from "./pages/RegisterIncomePage.jsx";
import RegisterExpensePage from "./pages/RegisterExpensePage.jsx";
import { useIncomeForm } from "./hooks/useIncomeForm.js";
import { useDespesaForm } from "./hooks/useDespesaForm.js";
import { useNavigation } from "./hooks/useNavigation.js";
import { useRendas } from "./hooks/useRendas.js";

export default function AppRoot() {
  const { page, navigate, goTo } = useNavigation();
  const { rendas, loading, error, success, saving, createRenda } = useRendas();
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
      goTo("/rendas");
    }
  }

  const totalRendas = rendas.reduce(
    (total, renda) => total + Number(renda.Valor),
    0,
  );

  return (
    <AppShell
      page={page}
      navigate={navigate}
      error={error || despesaError}
      success={success || despesaSuccess}
    >
      {page === "inicio" && (
        <HomePage
          totalRendas={totalRendas}
          quantidade={rendas.length}
          loading={loading}
          navigate={navigate}
        />
      )}
      {page === "rendas" && (
        <IncomeListPage rendas={rendas} loading={loading} />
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
          onSubmit={submitDespesa}
        />
      )}
    </AppShell>
  );
}
