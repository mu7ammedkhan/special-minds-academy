import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { UaeDatabase } from "./uae.types";

// Enquiries from the Academy's register-interest forms still go to the Special
// Minds UAE leads table, where staff already work them (/staff/leads on
// specialminds.ae). Everything else the Academy stores lives in its own
// database (lib/supabase/server.ts).
//
// Anonymous key, INSERT only: the UAE leads policy allows nothing else. No
// session, no cookies — this client never acts as a signed-in user.
export function uaeLeadsClient() {
  const url = process.env.UAE_SUPABASE_URL;
  const key = process.env.UAE_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("UAE_SUPABASE_URL and UAE_SUPABASE_ANON_KEY are not set.");
  return createClient<UaeDatabase>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
