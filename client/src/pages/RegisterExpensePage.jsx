import ExpenseForm from "../components/ExpenseForm.jsx";

export default function RegisterExpensePage({
  form,
  categorias,
  tipos,
  categoriaForm,
  loadingCategorias,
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
        tipos={tipos}
        categoriaForm={categoriaForm}
        loadingCategorias={loadingCategorias}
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
