const supabase = require("../config/supabase");

const gastoPrevistoFields =
  "ID,Nome,Motivo,ValorTotal,TipoID,TodoMes,Parcelas,ValorFixo,DiaCobrancaMensal,FormaDePagamento";

async function findAll() {
  const { data, error } = await supabase
    .from("gastos_previstos")
    .select(gastoPrevistoFields)
    .order("ID", { ascending: false });

  if (error) throw error;
  return data;
}

async function create(gastoPrevisto) {
  const { data, error } = await supabase
    .from("gastos_previstos")
    .insert(gastoPrevisto)
    .select(gastoPrevistoFields)
    .single();

  if (error) throw error;
  return data;
}

module.exports = { findAll, create };
