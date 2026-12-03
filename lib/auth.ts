import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/supabase/database.types";

// Ported from specialminds.ae (lib/auth.ts). Roles are the UAE ones, carried
// over with the accounts: master_admin, clinical_lead and staff run IBT;
// students are practitioners; an instructor is family_school plus a row in
// ibt_partner_users (see migration 0002).
export type AppUser = Database["public"]["Tables"]["app_users"]["Row"];

export async function getCurrentAppUser(): Promise<AppUser | null> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from("app_users").select("*").eq("id", user.id).single();
  return data ?? null;
}

export function isStaffRole(role: AppUser["role"] | undefined | null) {
  return role === "master_admin" || role === "clinical_lead" || role === "staff";
}

// Deletes, bulk import and demo-content removal are master_admin only. RLS
// doesn't tell the staff roles apart, so this app-layer check is the gate.
export function isMasterAdmin(role: AppUser["role"] | undefined | null) {
  return role === "master_admin";
}
