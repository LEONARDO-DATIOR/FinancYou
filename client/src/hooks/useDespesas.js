import { useEffect, useState } from "react";
import { fetchDespesas, updateDespesa } from "../services/despesaApi.js";

export function useDespesas() {
  const [despesas, setDespesas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadDespesas() {
      try {
        setDespesas(await fetchDespesas());
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadDespesas();
  }, []);

  function addDespesa(despesa) {
    setDespesas((current) =>
      [despesa, ...current].sort(
        (first, second) =>
          second.Data.localeCompare(first.Data) || second.ID - first.ID,
      ),
    );
  }

  async function saveDespesa(id, despesa) {
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const updated = await updateDespesa(id, despesa);
      setDespesas((current) =>
        current
          .map((item) => (item.ID === updated.ID ? updated : item))
          .sort(
            (first, second) =>
              second.Data.localeCompare(first.Data) || second.ID - first.ID,
          ),
      );
      setSuccess("Despesa atualizada com sucesso.");
      return true;
    } catch (updateError) {
      setError(updateError.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    despesas,
    loading,
    error,
    success,
    saving,
    addDespesa,
    updateDespesa: saveDespesa,
  };
}
