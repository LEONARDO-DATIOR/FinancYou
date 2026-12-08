const supabase = require("../config/supabase");

const rendaFields = "ID,TipoDeRenda,Nome,Data,Valor";

async function findAll() {
  const { data, error } = await supabase
    .from("renda")
    .select(rendaFields)
    .order("Data", { ascending: false })
    .order("ID", { ascending: false });

  if (error) throw error;
  return data;
}

async function create(renda) {
  const { data, error } = await supabase
    .from("renda")
    .insert(renda)
    .select(rendaFields)
    .single();

  if (error) throw error;
  return data;
}

async function update(id, renda) {
  const { data, error } = await supabase
    .from("renda")
    .update(renda)
    .eq("ID", id)
    .select(rendaFields)
    .maybeSingle();

  if (error) throw error;
  return data;
}

module.exports = { findAll, create, update };
