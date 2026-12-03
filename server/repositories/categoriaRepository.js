const supabase = require("../config/supabase");

const categoriaFields = "ID,Nome,TipoID,Importancia,Previsto";

async function findAll() {
  const { data, error } = await supabase
    .from("categoria")
    .select(categoriaFields)
    .order("Nome", { ascending: true })
    .order("ID", { ascending: false });

  if (error) throw error;
  return data;
}

async function create(categoria) {
  const { data, error } = await supabase
    .from("categoria")
    .insert(categoria)
    .select(categoriaFields)
    .single();

  if (error) throw error;
  return data;
}

module.exports = { findAll, create };
