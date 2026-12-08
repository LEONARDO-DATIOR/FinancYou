import { useEffect, useState } from "react";
import { fetchTipos } from "../services/tipoApi.js";
import {
  createGastoPrevisto,
  deleteGastoPrevisto,
  fetchGastosPrevistos,
  updateGastoPrevistoFinalizado,
} from "../services/gastoPrevistoApi.js";

const initialForm = (tipos = []) => ({
  Nome: "",
  Motivo: "",
  ValorTotal: "",
  ValorParcela: "",
  TipoID: tipos[0]?.ID ? String(tipos[0].ID) : "",
  TodoMes: false,
  Parcelas: "1",
  ValorFixo: false,
  DiaCobrancaMensal: "",
  FormaDePagamento: "Dinheiro",
});

function calculateTotal(valorParcela, parcelas) {
  const parsedValue = Number(valorParcela);
  const parsedInstallments = Number(parcelas);

  if (
    !Number.isFinite(parsedValue) ||
    parsedValue <= 0 ||
    !Number.isInteger(parsedInstallments) ||
    parsedInstallments <= 0
  ) {
    return "";
  }

  return ((Math.round(parsedValue * 100) * parsedInstallments) / 100).toFixed(2);
}

export function useGastoPrevistoForm() {
  const [form, setForm] = useState(initialForm);
  const [tipos, setTipos] = useState([]);
  const [loadingTipos, setLoadingTipos] = useState(true);
  const [gastosPrevistos, setGastosPrevistos] = useState([]);
  const [loadingGastosPrevistos, setLoadingGastosPrevistos] = useState(true);
  const [updatingGastoID, setUpdatingGastoID] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function refreshGastosPrevistos() {
    try {
      setGastosPrevistos(await fetchGastosPrevistos());
    } catch (loadError) {
      setError(loadError.message);
    }
  }

  useEffect(() => {
    async function loadTipos() {
      try {
        const loaded = await fetchTipos();
        setTipos(loaded);
        setForm((current) => ({
          ...current,
          TipoID: String(loaded[0]?.ID ?? ""),
        }));
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoadingTipos(false);
      }
    }

    loadTipos();
  }, []);

  useEffect(() => {
    async function loadGastosPrevistos() {
      try {
        await refreshGastosPrevistos();
      } finally {
        setLoadingGastosPrevistos(false);
      }
    }

    loadGastosPrevistos();
  }, []);

  function updateForm(event) {
    const { name, value, type, checked } = event.target;

    if (name === "TodoMes") {
      setForm((current) => {
        const ValorParcela = checked
          ? current.ValorParcela || current.ValorTotal
          : current.ValorTotal;
        const ValorTotal = checked
          ? calculateTotal(ValorParcela, current.Parcelas)
          : current.ValorTotal;

        return { ...current, TodoMes: checked, ValorParcela, ValorTotal };
      });
      return;
    }

    setForm((current) => {
      const updated = {
        ...current,
        [name]: type === "checkbox" ? checked : value,
      };

      if (name === "ValorTotal" && !current.TodoMes) {
        updated.ValorParcela = value;
      } else if (
        current.TodoMes &&
        (name === "ValorParcela" || name === "Parcelas")
      ) {
        updated.ValorTotal = calculateTotal(
          updated.ValorParcela,
          updated.Parcelas,
        );
      }

      return updated;
    });
  }

  async function submitGastoPrevisto(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.TipoID) {
      setError("Não foi possível carregar os tipos de gasto.");
      return false;
    }

    setSaving(true);
    try {
      const created = await createGastoPrevisto(form);
      setGastosPrevistos((current) => [created, ...current]);
      setForm(initialForm(tipos));
      setSuccess("Gasto previsto cadastrado com sucesso.");
      return true;
    } catch (createError) {
      setError(createError.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function setGastoPrevistoFinalizado(gastoPrevisto) {
    if (updatingGastoID !== null) return;

    setError("");
    setSuccess("");
    setUpdatingGastoID(gastoPrevisto.ID);

    try {
      const updated = await updateGastoPrevistoFinalizado(
        gastoPrevisto.ID,
        !gastoPrevisto.Finalizado,
      );
      setGastosPrevistos((current) =>
        current.map((item) => (item.ID === updated.ID ? updated : item)),
      );
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setUpdatingGastoID(null);
    }
  }

  async function removeGastoPrevisto(id, confirmation) {
    if (updatingGastoID !== null) return false;

    setError("");
    setSuccess("");
    setSaving(true);

    try {
      await deleteGastoPrevisto(id, confirmation);
      setGastosPrevistos((current) =>
        current.filter((item) => item.ID !== id),
      );
      setSuccess("Gasto previsto excluído com sucesso.");
      return true;
    } catch (deleteError) {
      setError(deleteError.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    form,
    tipos,
    loadingTipos,
    gastosPrevistos,
    loadingGastosPrevistos,
    updatingGastoID,
    saving,
    error,
    success,
    updateForm,
    refreshGastosPrevistos,
    setGastoPrevistoFinalizado,
    deleteGastoPrevisto: removeGastoPrevisto,
    submitGastoPrevisto,
  };
}
