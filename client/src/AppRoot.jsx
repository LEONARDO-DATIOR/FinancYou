import { useEffect } from "react";
import AppShell from "./components/AppShell/AppShell.jsx";
import HomePage from "./pages/HomePage/HomePage.jsx";
import IncomeListPage from "./pages/IncomeListPage/IncomeListPage.jsx";
import RegisterIncomePage from "./pages/RegisterIncomePage/RegisterIncomePage.jsx";
import RegisterExpensePage from "./pages/RegisterExpensePage/RegisterExpensePage.jsx";
import RegisterGastoPrevistoPage from "./pages/RegisterGastoPrevistoPage/RegisterGastoPrevistoPage.jsx";
import RendaDetailPage from "./pages/RendaDetailPage/RendaDetailPage.jsx";
import { useIncomeForm } from "./hooks/useIncomeForm.js";
import { useDespesaForm } from "./hooks/useDespesaForm.js";
import { useGastoPrevistoForm } from "./hooks/useGastoPrevistoForm.js";
import { useNavigation } from "./hooks/useNavigation.js";
import { useRendas } from "./hooks/useRendas.js";
import { useDespesas } from "./hooks/useDespesas.js";

export default function AppRoot() {
  const { page, rendaId, navigate, goTo } = useNavigation();
  const {
    rendas,
    loading,
    error,
    success,
    saving,
    refreshRendas,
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
      await refreshRendas();
      if (created.GastoPrevistoID) await refreshGastosPrevistos();
    }
  }

  async function updateExpense(id, despesa) {
    const updated = await updateDespesa(id, despesa);
    if (updated) await refreshRendas();
    return updated;
  }

  async function removeExpense(id, confirmation) {
    const removed = await deleteDespesa(id, confirmation);
    if (removed) await refreshRendas();
    return removed;
  }

  const totalRendas = rendas.reduce(
    (total, renda) => total + Number(renda.ValorRecebido),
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
          onOpen={(id) => goTo(`/rendas/${id}`)}
        />
      )}
      {page === "detalhe-renda" && (
        <RendaDetailPage
          renda={rendas.find((item) => String(item.ID) === rendaId)}
          despesas={despesas.filter((item) => String(item.RendaID) === rendaId)}
          loadingRendas={loading}
          loadingDespesas={loadingDespesas}
          onBack={() => goTo("/rendas")}
        />
      )}
      {page === "despesas" && (
        <RegisterExpensePage
          form={despesaForm}
          despesas={despesas}
          rendas={rendas}
          loadingRendas={loading}
          categorias={categorias}
          loading={loadingDespesas}
          savingUpdate={savingUpdateDespesa}
          onUpdate={updateExpense}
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
          onDelete={removeExpense}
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
