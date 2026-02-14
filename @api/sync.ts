import { supabase } from "./supabaseClient";
import { CookEntry, Transaction } from "../types";

export const uploadCookEntries = async (
  userId: string,
  entries: CookEntry[],
) => {
  if (!userId || !entries.length) return { error: null };
  // Upsert cook entries for the user
  const { error } = await supabase.from("cook_entries").upsert(
    entries.map((e) => ({ ...e, user_id: userId })),
    { onConflict: "id" },
  );
  return { error };
};

export const uploadTransactions = async (
  userId: string,
  transactions: Transaction[],
) => {
  if (!userId || !transactions.length) return { error: null };
  // Upsert transactions for the user
  const { error } = await supabase.from("transactions").upsert(
    transactions.map((t) => ({ ...t, user_id: userId })),
    { onConflict: "id" },
  );
  return { error };
};

export const fetchCookEntries = async (userId: string) => {
  if (!userId) return { data: [], error: null };
  const { data, error } = await supabase
    .from("cook_entries")
    .select("*")
    .eq("user_id", userId);
  return { data, error };
};

export const fetchTransactions = async (userId: string) => {
  if (!userId) return { data: [], error: null };
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId);
  return { data, error };
};
