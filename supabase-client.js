import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://mwvdojttbwgegvkrqyqt.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13dmRvanR0YndnZWd2a3JxeXF0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MjAwNzQsImV4cCI6MjA5NjQ5NjA3NH0.x9CCqqKQ0oQn9Z-v3hS2ib5MAUtzrqfmHLUeaJsyT_s";

export const isSupabaseConfigured =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR-PROJECT") &&
  !SUPABASE_ANON_KEY.includes("YOUR-SUPABASE");

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});

export function requireSupabaseConfig(statusTarget) {
  if (isSupabaseConfigured) return true;
  const message = "Add your Supabase URL and anon key in supabase-client.js first.";
  if (statusTarget) statusTarget.textContent = message;
  return false;
}
