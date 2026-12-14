/**
 * Public Supabase configuration (safe for client and server).
 * Never put SUPABASE_SERVICE_ROLE_KEY in NEXT_PUBLIC_* variables.
 */
export function getSupabasePublicEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";

  return {
    url,
    anonKey,
    isConfigured: Boolean(url && anonKey),
  };
}

export const supabaseConfig = {
  get url() {
    return getSupabasePublicEnv().url;
  },
  get anonKey() {
    return getSupabasePublicEnv().anonKey;
  },
  get isConfigured() {
    return getSupabasePublicEnv().isConfigured;
  },
} as const;
