import { useEffect, useState } from "react";
import { createDespesa, fetchCategorias } from "../services/despesaApi.js";
import { getToday } from "../utils/formatters.js";

const initialForm = (categorias = []) => ({
  Nome: "",
  Motivo: "",
  Data: getToday(),
  Previsto: false,
  FormaDePagamento: "Dinheiro",
  CategoriaID: categorias[0]?.ID ? String(categorias[0].ID) : "",
  Valor: "",
});

export function useDespesaForm() {
  const [form, setForm] = useState(initialForm);
  const [categorias, setCategorias] = useState([]);
  const [loadingCategorias, setLoadingCategorias] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadCategorias() {
      try {
        const loaded = await fetchCategorias();
        setCategorias(loaded);
        setForm((current) => ({
          ...current,
          CategoriaID: String(loaded[0]?.ID ?? ""),
        }));
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoadingCategorias(false);
      }
    }

    loadCategorias();
  }, []);

  function updateForm(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function resetForm() {
    setForm((current) => ({
      ...initialForm(categorias),
      Previsto: false,
      FormaDePagamento: "Dinheiro",
    }));
  }

  async function submitDespesa(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.CategoriaID) {
      setError("Cadastre uma categoria antes de cadastrar uma despesa.");
      return;
    }

    setSaving(true);

    try {
      const created = await createDespesa(form);
      resetForm();
      setSuccess("Despesa cadastrada com sucesso.");
      return created;
    } catch (createError) {
      setError(createError.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    form,
    categorias,
    loadingCategorias,
    saving,
    error,
    success,
    updateForm,
    submitDespesa,
  };
}
