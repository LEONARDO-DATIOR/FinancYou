import ExpenseForm from "../components/ExpenseForm.jsx";

export default function RegisterExpensePage({
  form,
  categorias,
  loadingCategorias,
  saving,
  updateForm,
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
        loadingCategorias={loadingCategorias}
        saving={saving}
        updateForm={updateForm}
        onSubmit={onSubmit}
      />
    </>
  );
}
