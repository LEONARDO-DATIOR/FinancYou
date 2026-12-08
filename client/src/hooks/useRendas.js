import { useEffect, useState } from "react";
import {
  createRenda,
  deleteRenda,
  fetchRendas,
  updateRenda,
} from "../services/rendaApi.js";

export function useRendas() {
  const [rendas, setRendas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadRendas() {
      setError("");

      try {
        setRendas(await fetchRendas());
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadRendas();
  }, []);

  async function refreshRendas() {
    try {
      setRendas(await fetchRendas());
      return true;
    } catch (loadError) {
      setError(loadError.message);
      return false;
    }
  }

  async function addRenda(renda) {
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const created = await createRenda(renda);
      setRendas((current) =>
        [created, ...current].sort(
          (first, second) =>
            second.Data.localeCompare(first.Data) || second.ID - first.ID,
        ),
      );
      setSuccess("Renda cadastrada com sucesso.");
      return true;
    } catch (createError) {
      setError(createError.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function saveRenda(id, renda) {
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const updated = await updateRenda(id, renda);
      setRendas((current) =>
        current
          .map((item) => (item.ID === updated.ID ? updated : item))
          .sort(
            (first, second) =>
              second.Data.localeCompare(first.Data) || second.ID - first.ID,
          ),
      );
      setSuccess("Renda atualizada com sucesso.");
      return true;
    } catch (updateError) {
      setError(updateError.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function removeRenda(id, confirmation) {
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      await deleteRenda(id, confirmation);
      setRendas((current) => current.filter((item) => item.ID !== id));
      setSuccess("Renda excluída com sucesso.");
      return true;
    } catch (deleteError) {
      setError(deleteError.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    rendas,
    loading,
    error,
    success,
    saving,
    refreshRendas,
    createRenda: addRenda,
    updateRenda: saveRenda,
    deleteRenda: removeRenda,
  };
}
