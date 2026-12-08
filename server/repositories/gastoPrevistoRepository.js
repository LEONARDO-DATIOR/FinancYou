const supabase = require("../config/supabase");

const gastoPrevistoFields =
  "ID,Nome,Motivo,ValorTotal,ValorParcela,ValorPendente,TipoID,TodoMes,Parcelas,ParcelasPendentes,ValorFixo,Finalizado,DiaCobrancaMensal,FormaDePagamento";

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

async function updateFinalizado(id, Finalizado) {
  const { data, error } = await supabase.rpc("finalizar_gasto_previsto", {
    p_gasto_previsto_id: id,
    p_finalizado: Finalizado,
  });

  if (error) throw error;
  return data;
}

async function findById(id) {
  const { data, error } = await supabase
    .from("gastos_previstos")
    .select(gastoPrevistoFields)
    .eq("ID", id)
    .maybeSingle();

  if (error) throw error;
  return data;
}

async function remove(id) {
  const { error } = await supabase
    .from("gastos_previstos")
    .delete()
    .eq("ID", id);

  if (error) throw error;
}

module.exports = { findAll, create, updateFinalizado, findById, remove };
