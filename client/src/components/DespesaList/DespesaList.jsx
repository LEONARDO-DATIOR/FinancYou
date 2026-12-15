import { useState } from "react";
import { currency, formatDate } from "../../utils/formatters.js";
import DespesaEditDialog from "../DespesaEditDialog/DespesaEditDialog.jsx";
import DeleteConfirmDialog from "../DeleteConfirmDialog/DeleteConfirmDialog.jsx";

const formaPagamentoLabel = {
  Credito: "Crédito",
  Debito: "Débito",
  Dinheiro: "Dinheiro",
  Pix: "Pix",
  Boleto: "Boleto",
  Outros: "Outros",
};

export default function DespesaList({
  despesas,
  rendas,
  loadingRendas,
  categorias,
  loading,
  saving,
  onSave,
  onDelete,
}) {
  const [selectedDespesa, setSelectedDespesa] = useState(null);
  const [despesaToDelete, setDespesaToDelete] = useState(null);

  return (
    <>
      <section
        className="panel list-panel planned-expense-list"
        aria-labelledby="expense-records-title"
      >
        <div className="panel-heading">
          <div>
            <p className="eyebrow">ACOMPANHAMENTO</p>
            <h2 id="expense-records-title">Despesas cadastradas</h2>
          </div>
          <span className="count">{despesas.length}</span>
        </div>

        {loading ? (
          <p className="empty-state">Carregando despesas...</p>
        ) : despesas.length === 0 ? (
          <p className="empty-state">Nenhuma despesa cadastrada.</p>
        ) : (
          <div className="planned-table-wrap">
            <table className="planned-table">
              <thead>
                <tr>
                  <th scope="col">Data</th>
                  <th scope="col">Nome</th>
                  <th scope="col">Motivo</th>
                  <th scope="col">Pagamento</th>
                  <th scope="col">Renda referente</th>
                  <th scope="col">Prevista</th>
                  <th scope="col">Valor</th>
                  <th scope="col">Ações</th>
                </tr>
              </thead>
              <tbody>
                {despesas.map((despesa) => (
                  <tr key={despesa.ID}>
                    <td>{formatDate(despesa.Data)}</td>
                    <th scope="row">{despesa.Nome}</th>
                    <td>{despesa.Motivo}</td>
                    <td>{formaPagamentoLabel[despesa.FormaDePagamento]}</td>
                    <td>
                      {despesa.RendaID == null
                        ? "Pendente"
                        : rendas.find(
                            (renda) =>
                              String(renda.ID) === String(despesa.RendaID),
                          )?.Nome ?? "Renda não encontrada"}
                    </td>
                    <td>{despesa.Previsto ? "Sim" : "Não"}</td>
                    <td>{currency.format(Number(despesa.Valor))}</td>
                    <td className="edit-action-cell">
                      <div className="row-action-buttons">
                        <button
                          type="button"
                          className="edit-item-button"
                          aria-label={`Editar despesa ${despesa.Nome}`}
                          title="Editar despesa"
                          onClick={() => setSelectedDespesa(despesa)}
                        >
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                            <path d="m14 5 5 5M4 20l4.2-.8L20 7.4 16.6 4 4.8 15.8 4 20Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="delete-item-button"
                          aria-label={`Excluir despesa ${despesa.Nome}`}
                          title="Excluir despesa"
                          onClick={() => setDespesaToDelete(despesa)}
                        >
                          ×
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      {selectedDespesa && (
        <DespesaEditDialog
          key={selectedDespesa.ID}
          despesa={selectedDespesa}
          categorias={categorias}
          rendas={rendas}
          loadingRendas={loadingRendas}
          saving={saving}
          onClose={() => setSelectedDespesa(null)}
          onSave={onSave}
        />
      )}
      {despesaToDelete && (
        <DeleteConfirmDialog
          key={despesaToDelete.ID}
          item={despesaToDelete}
          itemType="despesa"
          deleting={saving}
          onClose={() => setDespesaToDelete(null)}
          onConfirm={onDelete}
        />
      )}
    </>
  );
}
