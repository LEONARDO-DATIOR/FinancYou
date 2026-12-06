import ExpenseForm from "../components/ExpenseForm.jsx";

export default function RegisterExpensePage({
  form,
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
        <p className="eyebrow">NOVA SAÍDA</p>
        <h1>Cadastrar despesa</h1>
        <p>Registre uma saída para acompanhar seus gastos.</p>
      </section>
      <ExpenseForm
        form={form}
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
