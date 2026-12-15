import ExpenseForm from "../../components/ExpenseForm/ExpenseForm.jsx";
import DespesaList from "../../components/DespesaList/DespesaList.jsx";

export default function RegisterExpensePage({
  form,
  despesas,
  rendas,
  loadingRendas,
  loading,
  savingUpdate,
  onUpdate,
  onDelete,
  categorias,
  gastosPrevistos,
  tipos,
  categoriaForm,
  loadingCategorias,
  loadingGastosPrevistos,
  loadingTipos,
  saving,
  savingCategoria,
  showCategoriaDialog,
  updateForm,
  updateCategoriaForm,
  openCategoriaDialog,
  closeCategoriaDialog,
  submitCategoria,
  onSubmit,
}) {
  return (
    <>
      <section className="intro">
        <p className="eyebrow">ACOMPANHAMENTO</p>
        <h1>Despesas</h1>
        <p>Cadastre e acompanhe suas saídas.</p>
      </section>
      <DespesaList
        despesas={despesas}
        rendas={rendas}
        loadingRendas={loadingRendas}
        categorias={categorias}
        loading={loading}
        saving={savingUpdate}
        onSave={onUpdate}
        onDelete={onDelete}
      />
      <ExpenseForm
        form={form}
        rendas={rendas}
        loadingRendas={loadingRendas}
        categorias={categorias}
        gastosPrevistos={gastosPrevistos}
        tipos={tipos}
        categoriaForm={categoriaForm}
        loadingCategorias={loadingCategorias}
        loadingGastosPrevistos={loadingGastosPrevistos}
        loadingTipos={loadingTipos}
        saving={saving}
        savingCategoria={savingCategoria}
        showCategoriaDialog={showCategoriaDialog}
        updateForm={updateForm}
        updateCategoriaForm={updateCategoriaForm}
        openCategoriaDialog={openCategoriaDialog}
        closeCategoriaDialog={closeCategoriaDialog}
        submitCategoria={submitCategoria}
        onSubmit={onSubmit}
      />
    </>
  );
}
