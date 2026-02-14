import { supabase } from "./supabaseClient";

export const validateOtpCode = async (code: string): Promise<boolean> => {
  console.log("Validating OTP code:", code);
  const { data, error } = await supabase
    .from("otp")
    .select("otp")
    .eq("otp", code)
    .maybeSingle();
  if (error) {
    console.error("Error validating OTP code:", error);
    return false;
  }
  console.log("Supabase OTP validation result:", data);
  return !!data;
};

export const signIn = async (email: string, password: string) => {
  return await supabase.auth.signInWithPassword({ email, password });
};

export const signUp = async (email: string, password: string) => {
  return await supabase.auth.signUp({ email, password });
};

export const signOut = async () => {
  return await supabase.auth.signOut();
};

export const getUser = async () => {
  return await supabase.auth.getUser();
};

export const resetPassword = async (email: string) => {
  const redirectTo =
    process.env.EXPO_PUBLIC_SUPABASE_REDIRECT_URL ||
    "exp://localhost:19000/--/reset-password";
  return await supabase.auth.resetPasswordForEmail(email, {
    redirectTo,
  });
};
