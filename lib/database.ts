import { createClient } from "@supabase/supabase-js";

function getSupabaseClient() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SECRET_KEY environment variable"
    );
  }

  return createClient(supabaseUrl, supabaseSecretKey);
}

export async function saveUrl(code: string, url: string): Promise<void> {
  const supabase = getSupabaseClient();
  const { error } = await supabase.from("urls").insert({
    short_code: code,
    original_code: url,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function getUrl(code: string): Promise<string | undefined> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("urls")
    .select("original_code")
    .eq("short_code", code)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data?.original_code ?? undefined;
}