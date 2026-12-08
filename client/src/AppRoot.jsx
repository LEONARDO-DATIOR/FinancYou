import { useEffect } from "react";
import AppShell from "./components/AppShell.jsx";
import HomePage from "./pages/HomePage.jsx";
import IncomeListPage from "./pages/IncomeListPage.jsx";
import RegisterIncomePage from "./pages/RegisterIncomePage.jsx";
import RegisterExpensePage from "./pages/RegisterExpensePage.jsx";
import RegisterGastoPrevistoPage from "./pages/RegisterGastoPrevistoPage.jsx";
import { useIncomeForm } from "./hooks/useIncomeForm.js";
import { useDespesaForm } from "./hooks/useDespesaForm.js";
import { useGastoPrevistoForm } from "./hooks/useGastoPrevistoForm.js";
import { useNavigation } from "./hooks/useNavigation.js";
import { useRendas } from "./hooks/useRendas.js";
import { useDespesas } from "./hooks/useDespesas.js";

export default function AppRoot() {
  const { page, navigate, goTo } = useNavigation();
  const {
    rendas,
    loading,
    error,
    success,
    saving,
    createRenda,
    updateRenda,
    deleteRenda,
  } = useRendas();
  const {
    despesas,
    loading: loadingDespesas,
    error: despesasError,
    success: despesasSuccess,
    saving: savingUpdateDespesa,
    addDespesa,
    updateDespesa,
    deleteDespesa,
  } = useDespesas();
  const { form, updateForm, resetForm } = useIncomeForm();
  const {
    form: despesaForm,
    categorias,
    gastosPrevistos: gastosPrevistosParaDespesa,
    tipos,
    categoriaForm,
    loadingCategorias,
    loadingGastosPrevistos: loadingGastosPrevistosParaDespesa,
    refreshGastosPrevistos: refreshGastosPrevistosParaDespesa,
    loadingTipos,
    saving: savingDespesa,
    savingCategoria,
    showCategoriaDialog,
    error: despesaError,
    success: despesaSuccess,
    updateForm: updateDespesaForm,
    updateCategoriaForm,
    openCategoriaDialog,
    closeCategoriaDialog,
    submitCategoria,
    submitDespesa,
  } = useDespesaForm();
  const {
    form: gastoPrevistoForm,
    tipos: tiposGastoPrevisto,
    loadingTipos: loadingTiposGastoPrevisto,
    gastosPrevistos,
    loadingGastosPrevistos,
    updatingGastoID,
    refreshGastosPrevistos,
    saving: savingGastoPrevisto,
    error: gastoPrevistoError,
    success: gastoPrevistoSuccess,
    updateForm: updateGastoPrevistoForm,
    setGastoPrevistoFinalizado,
    deleteGastoPrevisto,
    submitGastoPrevisto,
  } = useGastoPrevistoForm();

  useEffect(() => {
    if (page === "despesas") {
      refreshGastosPrevistosParaDespesa();
    }
  }, [page, refreshGastosPrevistosParaDespesa]);

  async function submitForm(event) {
    event.preventDefault();
    const created = await createRenda(form);

    if (created) {
      resetForm();
      goTo("/rendas");
    }
  }

  async function submitExpense(event) {
    const created = await submitDespesa(event);
    if (created) {
      addDespesa(created);
      if (created.GastoPrevistoID) await refreshGastosPrevistos();
    }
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
      error={error || despesaError || gastoPrevistoError || despesasError}
      success={
        success || despesaSuccess || despesasSuccess || gastoPrevistoSuccess
      }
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
      {page === "rendas" && (
        <RegisterIncomePage
          form={form}
          rendas={rendas}
          loading={loading}
          saving={saving}
          savingUpdate={saving}
          updateForm={updateForm}
          onSubmit={submitForm}
          onUpdate={updateRenda}
          onDelete={deleteRenda}
        />
      )}
      {page === "despesas" && (
        <RegisterExpensePage
          form={despesaForm}
          despesas={despesas}
          categorias={categorias}
          loading={loadingDespesas}
          savingUpdate={savingUpdateDespesa}
          onUpdate={updateDespesa}
          gastosPrevistos={gastosPrevistosParaDespesa}
          tipos={tipos}
          categoriaForm={categoriaForm}
          loadingCategorias={loadingCategorias}
          loadingGastosPrevistos={loadingGastosPrevistosParaDespesa}
          loadingTipos={loadingTipos}
          saving={savingDespesa}
          savingCategoria={savingCategoria}
          showCategoriaDialog={showCategoriaDialog}
          updateForm={updateDespesaForm}
          updateCategoriaForm={updateCategoriaForm}
          openCategoriaDialog={openCategoriaDialog}
          closeCategoriaDialog={closeCategoriaDialog}
          submitCategoria={submitCategoria}
          onSubmit={submitExpense}
          onDelete={deleteDespesa}
        />
      )}
      {page === "cadastro-gasto-previsto" && (
        <RegisterGastoPrevistoPage
          form={gastoPrevistoForm}
          tipos={tiposGastoPrevisto}
          loadingTipos={loadingTiposGastoPrevisto}
          gastosPrevistos={gastosPrevistos}
          loadingGastosPrevistos={loadingGastosPrevistos}
          updatingGastoID={updatingGastoID}
          saving={savingGastoPrevisto}
          updateForm={updateGastoPrevistoForm}
          onToggleFinalizado={setGastoPrevistoFinalizado}
          onDelete={deleteGastoPrevisto}
          onSubmit={submitGastoPrevisto}
        />
      )}
    </AppShell>
  );
}
