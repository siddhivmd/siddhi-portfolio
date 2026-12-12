import { createClient } from '@supabase/supabase-js';

// The URL and anon/publishable key are PUBLIC by design: Row Level Security in
// supabase/schema.sql decides what this key may do. Never put the service_role key here.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && key);

export const supabase = supabaseConfigured ? createClient(url, key) : null;
