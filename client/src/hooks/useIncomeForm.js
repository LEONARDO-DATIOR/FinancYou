import { useState } from "react";
import { getToday } from "../utils/formatters.js";

const initialForm = () => ({
  TipoDeRenda: "Salário",
  Nome: "",
  Data: getToday(),
  Valor: "",
});

export function useIncomeForm() {
  const [form, setForm] = useState(initialForm);

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setForm((current) => ({ ...current, Nome: "", Valor: "" }));
  }

  return { form, updateForm, resetForm };
}
