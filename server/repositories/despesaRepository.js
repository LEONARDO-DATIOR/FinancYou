const supabase = require("../config/supabase");

const despesaFields =
  "ID,Nome,Motivo,Data,Previsto,FormaDePagamento,CategoriaID,Valor,GastoPrevistoID,RendaID,RendaPendente";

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
      p_renda_id: despesa.RendaID,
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
    p_renda_id: despesa.RendaID,
    p_valor: despesa.Valor,
  });

  if (error) throw error;
  return data;
}

async function findById(id) {
  const { data, error } = await supabase
    .from("despesa")
    .select(despesaFields)
    .eq("ID", id)
    .maybeSingle();

  if (error) throw error;
  return data;
}

async function remove(id) {
  const { data, error } = await supabase
    .from("despesa")
    .select("ID,GastoPrevistoID")
    .eq("ID", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) return false;

  if (data.GastoPrevistoID) {
    const { error: rpcError } = await supabase.rpc("remover_despesa", {
      p_despesa_id: id,
    });
    if (rpcError) throw rpcError;
  } else {
    const { error: deleteError } = await supabase
      .from("despesa")
      .delete()
      .eq("ID", id);
    if (deleteError) throw deleteError;
  }

  return true;
}

module.exports = { findAll, create, update, findById, remove };
