const supabase = require("../config/supabase");

const despesaFields =
  "ID,Nome,Motivo,Data,Previsto,FormaDePagamento,CategoriaID,Valor";

async function findAll() {
  const { data, error } = await supabase
    .from("despesa")
    .select(despesaFields)
    .order("Data", { ascending: false })
    .order("ID", { ascending: false });

  if (error) throw error;
  return data;
}

async function create(despesa) {
  const { data, error } = await supabase
    .from("despesa")
    .insert(despesa)
    .select(despesaFields)
    .single();

  if (error) throw error;
  return data;
}

module.exports = { findAll, create };
