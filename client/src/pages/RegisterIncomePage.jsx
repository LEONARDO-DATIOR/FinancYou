import IncomeForm from "../components/IncomeForm.jsx";

export default function RegisterIncomePage({
  form,
  saving,
  updateForm,
  onSubmit,
}) {
  return (
    <>
      <section className="intro">
        <p className="eyebrow">NOVA ENTRADA</p>
        <h1>Cadastrar renda</h1>
        <p>Registre uma entrada para acompanhar seu dinheiro.</p>
      </section>
      <IncomeForm
        form={form}
        saving={saving}
        updateForm={updateForm}
        onSubmit={onSubmit}
      />
    </>
  );
}
