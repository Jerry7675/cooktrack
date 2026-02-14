import { supabase } from "./supabaseClient";

export const uploadImage = async (file: File, path: string) => {
  const bucket = process.env.EXPO_PUBLIC_SUPABASE_BUCKET_NAME;
  const { data, error } = await supabase.storage
    .from(bucket!)
    .upload(path, file);
  return { data, error };
};

export const getImageUrl = (path: string) => {
  const bucket = process.env.EXPO_PUBLIC_SUPABASE_BUCKET_NAME;
  return supabase.storage.from(bucket!).getPublicUrl(path).data.publicUrl;
};
