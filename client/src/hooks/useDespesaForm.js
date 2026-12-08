import { useCallback, useEffect, useState } from "react";
import {
  createCategoria,
  createDespesa,
  fetchCategorias,
} from "../services/despesaApi.js";
import { fetchTipos } from "../services/tipoApi.js";
import { fetchGastosPrevistos } from "../services/gastoPrevistoApi.js";
import { getToday } from "../utils/formatters.js";

const initialForm = (categorias = []) => ({
  Nome: "",
  Motivo: "",
  Data: getToday(),
  Previsto: false,
  GastoPrevistoID: "",
  RendaID: "",
  FormaDePagamento: "Dinheiro",
  CategoriaID: categorias[0]?.ID ? String(categorias[0].ID) : "",
  Valor: "",
});

const initialCategoriaForm = (tipos = []) => ({
  Nome: "",
  TipoID: tipos[0]?.ID ? String(tipos[0].ID) : "",
  Importancia: "3",
  Previsto: false,
});

export function useDespesaForm() {
  const [form, setForm] = useState(initialForm);
  const [categorias, setCategorias] = useState([]);
  const [gastosPrevistos, setGastosPrevistos] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [categoriaForm, setCategoriaForm] = useState(initialCategoriaForm);
  const [loadingCategorias, setLoadingCategorias] = useState(true);
  const [loadingGastosPrevistos, setLoadingGastosPrevistos] = useState(true);
  const [loadingTipos, setLoadingTipos] = useState(true);
  const [showCategoriaDialog, setShowCategoriaDialog] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savingCategoria, setSavingCategoria] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const refreshGastosPrevistos = useCallback(async () => {
    try {
      setGastosPrevistos(await fetchGastosPrevistos());
    } catch (loadError) {
      setError(loadError.message);
    }
  }, []);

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

  useEffect(() => {
    async function loadGastosPrevistos() {
      try {
        await refreshGastosPrevistos();
      } finally {
        setLoadingGastosPrevistos(false);
      }
    }

    loadGastosPrevistos();
  }, [refreshGastosPrevistos]);

  useEffect(() => {
    async function loadTipos() {
      try {
        const loaded = await fetchTipos();
        setTipos(loaded);
        setCategoriaForm((current) => ({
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

    if (name === "Previsto") {
      setForm((current) => ({
        ...current,
        Previsto: checked,
        GastoPrevistoID: checked ? current.GastoPrevistoID : "",
      }));
      return;
    }

    if (name === "GastoPrevistoID") {
      const gastoPrevisto = gastosPrevistos.find(
        (item) => String(item.ID) === value,
      );
      const categoria = gastoPrevisto
        ? categorias.find(
            (item) => Number(item.TipoID) === Number(gastoPrevisto.TipoID),
          )
        : null;
      const parcelasPendentes = Number(gastoPrevisto?.ParcelasPendentes ?? 0);
      const valorPendente = Number(gastoPrevisto?.ValorPendente ?? 0);
      const valorParcela =
        parcelasPendentes <= 1
          ? valorPendente
          : Number(gastoPrevisto?.ValorParcela) ||
            Math.round((valorPendente / parcelasPendentes) * 100) / 100;

      setForm((current) => ({
        ...current,
        GastoPrevistoID: value,
        ...(gastoPrevisto
          ? {
              Nome: gastoPrevisto.Nome,
              Motivo: gastoPrevisto.Motivo,
              Data: getToday(),
              FormaDePagamento: gastoPrevisto.FormaDePagamento,
              CategoriaID: categoria ? String(categoria.ID) : "",
              Valor: valorParcela ? String(valorParcela) : "",
            }
          : {}),
      }));
      return;
    }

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

  function updateCategoriaForm(event) {
    const { name, value, type, checked } = event.target;
    setCategoriaForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function openCategoriaDialog() {
    setError("");
    setSuccess("");
    setShowCategoriaDialog(true);
  }

  function closeCategoriaDialog() {
    setShowCategoriaDialog(false);
    setCategoriaForm(initialCategoriaForm(tipos));
  }

  async function submitCategoria(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSavingCategoria(true);

    try {
      const created = await createCategoria(categoriaForm);
      setCategorias((current) =>
        [...current, created].sort((first, second) =>
          first.Nome.localeCompare(second.Nome, "pt-BR"),
        ),
      );
      setForm((current) => ({
        ...current,
        CategoriaID: String(created.ID),
      }));
      setSuccess("Categoria cadastrada com sucesso.");
      closeCategoriaDialog();
    } catch (createError) {
      setError(createError.message);
    } finally {
      setSavingCategoria(false);
    }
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
      if (created.GastoPrevistoID) {
        const valorPendente = Math.max(
          0,
          Math.round(
            (Number(
              gastosPrevistos.find(
                (item) =>
                  String(item.ID) === String(created.GastoPrevistoID),
              )?.ValorPendente ?? 0,
            ) -
              Number(form.Valor)) *
              100,
          ) / 100,
        );
        setGastosPrevistos((current) =>
          current.map((item) =>
            String(item.ID) === String(created.GastoPrevistoID)
              ? {
                  ...item,
                  ValorPendente: valorPendente,
                  ParcelasPendentes:
                    valorPendente === 0
                      ? 0
                      : Math.max(0, Number(item.ParcelasPendentes) - 1),
                  Finalizado: valorPendente === 0,
                }
              : item,
          ),
        );
      }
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
    gastosPrevistos,
    tipos,
    categoriaForm,
    loadingCategorias,
    loadingGastosPrevistos,
    loadingTipos,
    showCategoriaDialog,
    saving,
    savingCategoria,
    error,
    success,
    updateForm,
    refreshGastosPrevistos,
    updateCategoriaForm,
    openCategoriaDialog,
    closeCategoriaDialog,
    submitCategoria,
    submitDespesa,
  };
}
