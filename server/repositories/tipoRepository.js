const supabase = require("../config/supabase");

async function findAll() {
  const { data, error } = await supabase
    .from("tipo")
    .select("ID,Codigo,Nome")
    .order("ID", { ascending: true });

  if (error) throw error;
  return data;
}

async function existsById(id) {
  const { data, error } = await supabase
    .from("tipo")
    .select("ID")
    .eq("ID", id)
    .maybeSingle();

  if (error) throw error;
  return data !== null;
}

module.exports = { findAll, existsById };
