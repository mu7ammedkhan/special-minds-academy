import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./database.types";

// Browser client for the Academy database, used by the lesson player and the
// staff video upload. Signed in through the same cookies as the server client.
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
