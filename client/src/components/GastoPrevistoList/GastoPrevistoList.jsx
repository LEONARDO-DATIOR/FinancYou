import { useState } from "react";
import { currency } from "../../utils/formatters.js";
import DeleteConfirmDialog from "../DeleteConfirmDialog/DeleteConfirmDialog.jsx";
import "./GastoPrevistoList.css";

export default function GastoPrevistoList({
  gastosPrevistos,
  loading,
  updatingID,
  saving,
  onToggleFinalizado,
  onDelete,
}) {
  const [gastoToDelete, setGastoToDelete] = useState(null);
  return (
    <>
    <section
      className="panel list-panel planned-expense-list"
      aria-labelledby="planned-expense-list-title"
    >
      <div className="panel-heading">
        <div>
          <p className="eyebrow">ACOMPANHAMENTO</p>
          <h2 id="planned-expense-list-title">Gastos previstos</h2>
        </div>
        <span className="count">{gastosPrevistos.length}</span>
      </div>

      {loading ? (
        <p className="empty-state">Carregando gastos previstos...</p>
      ) : gastosPrevistos.length === 0 ? (
        <p className="empty-state">Nenhum gasto previsto cadastrado.</p>
      ) : (
        <div className="planned-table-wrap">
          <table className="planned-table">
            <thead>
              <tr>
                <th scope="col">Nome</th>
                <th scope="col">Valor total</th>
                <th scope="col">Valor da parcela</th>
                <th scope="col">Valor pendente</th>
                <th scope="col">Cobrado todo mês</th>
                <th scope="col">Parcelas pendentes</th>
                <th scope="col">Valor fixo</th>
                <th scope="col">Finalizado</th>
                <th scope="col">Ações</th>
              </tr>
            </thead>
            <tbody>
              {gastosPrevistos.map((gasto) => (
                <tr key={gasto.ID}>
                  <th scope="row">{gasto.Nome}</th>
                  <td>{currency.format(Number(gasto.ValorTotal))}</td>
                  <td>{currency.format(Number(gasto.ValorParcela))}</td>
                  <td>{currency.format(Number(gasto.ValorPendente))}</td>
                  <td>{gasto.TodoMes ? "Sim" : "Não"}</td>
                  <td>{gasto.ParcelasPendentes}</td>
                  <td>{gasto.ValorFixo ? "Sim" : "Não"}</td>
                  <td>
                    <button
                      className={`planned-status-button ${
                        gasto.Finalizado ? "is-finalized" : ""
                      }`}
                      type="button"
                      aria-pressed={gasto.Finalizado}
                      disabled={updatingID !== null}
                      onClick={() => onToggleFinalizado(gasto)}
                    >
                      {updatingID === gasto.ID
                        ? "Atualizando..."
                        : gasto.Finalizado
                          ? "Finalizado · Reabrir"
                          : "Marcar finalizado"}
                    </button>
                  </td>
                  <td className="edit-action-cell">
                    <button
                      type="button"
                      className="delete-item-button"
                      aria-label={`Excluir gasto previsto ${gasto.Nome}`}
                      title="Excluir gasto previsto"
                      onClick={() => setGastoToDelete(gasto)}
                      disabled={updatingID !== null}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
      {gastoToDelete && (
        <DeleteConfirmDialog
          key={gastoToDelete.ID}
          item={gastoToDelete}
          itemType="gasto previsto"
          deleting={saving}
          onClose={() => setGastoToDelete(null)}
          onConfirm={onDelete}
        />
      )}
    </>
  );
}
