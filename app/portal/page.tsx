import { redirect } from "next/navigation";
import { getCurrentAppUser, isStaffRole } from "@/lib/auth";
import { getPartnerContext } from "@/lib/ibt-portal.server";

// /portal is where sign-in lands. On the Academy there's one thing to show each
// kind of account, so send them straight to it: staff to the IBT workspace,
// the instructor to their dashboard, everyone else to their course.
export default async function PortalHome() {
  const appUser = await getCurrentAppUser();
  if (!appUser) redirect("/portal/training");
  if (isStaffRole(appUser.role)) redirect("/staff/ibt");
  const partner = await getPartnerContext(appUser.id, appUser.role);
  if (partner.allowed) redirect("/partner");
  redirect("/portal/training");
}
