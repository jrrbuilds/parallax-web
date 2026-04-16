import { createClient } from "@supabase/supabase-js";

// These env vars are prefixed NEXT_PUBLIC_ which means they are exposed to the
// browser. That's intentional and safe: the publishable key is designed for
// frontend use, with Row-Level Security (RLS) policies in Postgres handling
// actual access control.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    "Missing Supabase env vars. Check that .env.local exists and contains NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY."
  );
}

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
