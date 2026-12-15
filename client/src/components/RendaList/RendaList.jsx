import { useState } from "react";
import { currency, formatDate } from "../../utils/formatters.js";
import RendaEditDialog from "../RendaEditDialog/RendaEditDialog.jsx";
import DeleteConfirmDialog from "../DeleteConfirmDialog/DeleteConfirmDialog.jsx";
import "./RendaList.css";

export default function RendaList({
  rendas,
  loading,
  saving,
  onSave,
  onDelete,
  onOpen,
}) {
  const [selectedRenda, setSelectedRenda] = useState(null);
  const [rendaToDelete, setRendaToDelete] = useState(null);

  return (
    <>
      <section
        className="panel list-panel planned-expense-list"
        aria-labelledby="income-records-title"
      >
        <div className="panel-heading">
          <div>
            <p className="eyebrow">ACOMPANHAMENTO</p>
            <h2 id="income-records-title">Rendas cadastradas</h2>
          </div>
          <span className="count">{rendas.length}</span>
        </div>

        {loading ? (
          <p className="empty-state">Carregando rendas...</p>
        ) : rendas.length === 0 ? (
          <p className="empty-state">Nenhuma renda cadastrada.</p>
        ) : (
          <div className="planned-table-wrap">
            <table className="planned-table">
              <thead>
                <tr>
                  <th scope="col">Data</th>
                  <th scope="col">Nome</th>
                  <th scope="col">Tipo</th>
                  <th scope="col">Valor recebido</th>
                  <th scope="col">Valor restante</th>
                  <th scope="col">Ações</th>
                </tr>
              </thead>
              <tbody>
                {rendas.map((renda) => (
                  <tr
                    key={renda.ID}
                    className="clickable-row"
                    onClick={(event) => {
                      if (!event.target.closest("button, a")) onOpen(renda.ID);
                    }}
                  >
                    <td>{formatDate(renda.Data)}</td>
                    <th scope="row">
                      <a
                        className="renda-detail-link"
                        href={`/rendas/${renda.ID}`}
                        onClick={(event) => {
                          event.preventDefault();
                          onOpen(renda.ID);
                        }}
                      >
                        {renda.Nome}
                      </a>
                    </th>
                    <td>{renda.TipoDeRenda}</td>
                    <td>{currency.format(Number(renda.ValorRecebido))}</td>
                    <td>{currency.format(Number(renda.ValorRestante))}</td>
                    <td className="edit-action-cell">
                      <div className="row-action-buttons">
                        <button
                          type="button"
                          className="edit-item-button"
                          aria-label={`Editar renda ${renda.Nome}`}
                          title="Editar renda"
                          onClick={() => setSelectedRenda(renda)}
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="m14 5 5 5M4 20l4.2-.8L20 7.4 16.6 4 4.8 15.8 4 20Z"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.8"
                            />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="delete-item-button"
                          aria-label={`Excluir renda ${renda.Nome}`}
                          title="Excluir renda"
                          onClick={() => setRendaToDelete(renda)}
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
      {selectedRenda && (
        <RendaEditDialog
          key={selectedRenda.ID}
          renda={selectedRenda}
          saving={saving}
          onClose={() => setSelectedRenda(null)}
          onSave={onSave}
        />
      )}
      {rendaToDelete && (
        <DeleteConfirmDialog
          key={rendaToDelete.ID}
          item={rendaToDelete}
          itemType="renda"
          deleting={saving}
          onClose={() => setRendaToDelete(null)}
          onConfirm={onDelete}
        />
      )}
    </>
  );
}
