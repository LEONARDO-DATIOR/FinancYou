import IncomeForm from "../../components/IncomeForm/IncomeForm.jsx";
import RendaList from "../../components/RendaList/RendaList.jsx";

export default function RegisterIncomePage({
  form,
  rendas,
  loading,
  saving,
  savingUpdate,
  updateForm,
  onSubmit,
  onUpdate,
  onDelete,
  onOpen,
}) {
  return (
    <>
      <section className="intro">
        <p className="eyebrow">ACOMPANHAMENTO</p>
        <h1>Rendas</h1>
        <p>Cadastre e acompanhe suas entradas.</p>
      </section>
      <RendaList
        rendas={rendas}
        loading={loading}
        saving={savingUpdate}
        onSave={onUpdate}
        onDelete={onDelete}
        onOpen={onOpen}
      />
      <IncomeForm
        form={form}
        saving={saving}
        updateForm={updateForm}
        onSubmit={onSubmit}
      />
    </>
  );
}
