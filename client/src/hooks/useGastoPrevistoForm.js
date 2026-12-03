import { useEffect, useState } from "react";
import { fetchTipos } from "../services/tipoApi.js";
import { createGastoPrevisto } from "../services/gastoPrevistoApi.js";

const initialForm = (tipos = []) => ({
  Nome: "",
  Motivo: "",
  ValorTotal: "",
  TipoID: tipos[0]?.ID ? String(tipos[0].ID) : "",
  TodoMes: false,
  Parcelas: "1",
  ValorFixo: false,
  DiaCobrancaMensal: "",
  FormaDePagamento: "Dinheiro",
});

export function useGastoPrevistoForm() {
  const [form, setForm] = useState(initialForm);
  const [tipos, setTipos] = useState([]);
  const [loadingTipos, setLoadingTipos] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

  function updateForm(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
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
      await createGastoPrevisto(form);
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

  return {
    form,
    tipos,
    loadingTipos,
    saving,
    error,
    success,
    updateForm,
    submitGastoPrevisto,
  };
}
