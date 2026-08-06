import { createClient } from "@supabase/supabase-js";

// Filled from Vercel env vars once the Starters Supabase project exists
// (master doc §11 — pending). Values are separate from the MET project.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
