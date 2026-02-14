import { supabase } from "./supabaseClient";

export const uploadToBucket = async (file: File, path: string) => {
  const bucket = process.env.EXPO_PUBLIC_SUPABASE_BUCKET_NAME;
  const { data, error } = await supabase.storage
    .from(bucket!)
    .upload(path, file);
  return { data, error };
};

export const getBucketImageUrl = (path: string) => {
  const bucket = process.env.EXPO_PUBLIC_SUPABASE_BUCKET_NAME;
  return supabase.storage.from(bucket!).getPublicUrl(path).data.publicUrl;
};

export const deleteFromBucket = async (path: string) => {
  const bucket = process.env.EXPO_PUBLIC_SUPABASE_BUCKET_NAME;
  const { error } = await supabase.storage.from(bucket!).remove([path]);
  return error;
};
