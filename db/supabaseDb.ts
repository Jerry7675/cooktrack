import { supabase } from "../@api/supabaseClient";

export const insertData = async (table: string, data: any) => {
  const { error } = await supabase.from(table).insert([data]);
  return error;
};

export const fetchData = async (table: string) => {
  const { data, error } = await supabase.from(table).select("*");
  return { data, error };
};

export const updateData = async (table: string, id: string, updates: any) => {
  const { error } = await supabase.from(table).update(updates).eq("id", id);
  return error;
};

export const deleteData = async (table: string, id: string) => {
  const { error } = await supabase.from(table).delete().eq("id", id);
  return error;
};
