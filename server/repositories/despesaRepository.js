const supabase = require("../config/supabase");

const despesaFields =
  "ID,Nome,Motivo,Data,Previsto,FormaDePagamento,CategoriaID,Valor,GastoPrevistoID";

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
  if (despesa.GastoPrevistoID) {
    const { data, error } = await supabase.rpc("registrar_despesa_prevista", {
      p_gasto_previsto_id: despesa.GastoPrevistoID,
      p_nome: despesa.Nome,
      p_motivo: despesa.Motivo,
      p_data: despesa.Data,
      p_forma_de_pagamento: despesa.FormaDePagamento,
      p_categoria_id: despesa.CategoriaID,
      p_valor: despesa.Valor,
    });

    if (error) throw error;
    return data;
  }

  const { data, error } = await supabase
    .from("despesa")
    .insert(despesa)
    .select(despesaFields)
    .single();

  if (error) throw error;
  return data;
}

async function update(id, despesa) {
  const { data, error } = await supabase.rpc("atualizar_despesa", {
    p_despesa_id: id,
    p_nome: despesa.Nome,
    p_motivo: despesa.Motivo,
    p_data: despesa.Data,
    p_forma_de_pagamento: despesa.FormaDePagamento,
    p_categoria_id: despesa.CategoriaID,
    p_valor: despesa.Valor,
  });

  if (error) throw error;
  return data;
}

module.exports = { findAll, create, update };
