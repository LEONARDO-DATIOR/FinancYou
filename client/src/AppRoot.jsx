import AppShell from "./components/AppShell.jsx";
import HomePage from "./pages/HomePage.jsx";
import IncomeListPage from "./pages/IncomeListPage.jsx";
import RegisterIncomePage from "./pages/RegisterIncomePage.jsx";
import { useIncomeForm } from "./hooks/useIncomeForm.js";
import { useNavigation } from "./hooks/useNavigation.js";
import { useRendas } from "./hooks/useRendas.js";

export default function AppRoot() {
  const { page, navigate, goTo } = useNavigation();
  const { rendas, loading, error, success, saving, createRenda } = useRendas();
  const { form, updateForm, resetForm } = useIncomeForm();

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
    <AppShell page={page} navigate={navigate} error={error} success={success}>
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
    </AppShell>
  );
}
