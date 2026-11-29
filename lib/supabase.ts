import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// Server-side public reads: no session, so the result is the same for everyone and safe to cache.
export const publicClient = () =>
  createClient(URL, KEY, { auth: { persistSession: false, autoRefreshToken: false } });

// Browser client: keeps the staff session in localStorage. Row-level security decides what it may do.
let browser: SupabaseClient | undefined;
export const browserClient = () => (browser ??= createClient(URL, KEY));

// Server action helper: acts as the caller by forwarding their access token.
export const clientForToken = (token: string) =>
  createClient(URL, KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
