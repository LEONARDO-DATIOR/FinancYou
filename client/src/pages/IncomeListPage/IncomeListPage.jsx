import IncomeList from "../../components/IncomeList/IncomeList.jsx";

export default function IncomeListPage({ rendas, despesas, loading }) {
  return (
    <>
      <section className="intro">
        <p className="eyebrow">VISÃO GERAL</p>
        <h1>Rendas e despesas</h1>
        <p>Acompanhe todas as entradas e saídas que você cadastrou.</p>
      </section>
      <IncomeList rendas={rendas} despesas={despesas} loading={loading} />
    </>
  );
}
