import IncomeList from "../components/IncomeList.jsx";

export default function IncomeListPage({ rendas, loading }) {
  return (
    <>
      <section className="intro">
        <p className="eyebrow">VISÃO GERAL</p>
        <h1>Suas rendas</h1>
        <p>Acompanhe todas as entradas que você cadastrou.</p>
      </section>
      <IncomeList rendas={rendas} loading={loading} />
    </>
  );
}
