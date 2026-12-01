import { useEffect, useState } from "react";
import { fetchDespesas } from "../services/despesaApi.js";

export function useDespesas() {
  const [despesas, setDespesas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return { despesas, loading, error, addDespesa };
}
