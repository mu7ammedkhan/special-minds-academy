import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { GraduationCap, BellRing, MessageSquare, Clapperboard, ListChecks, Wallet, Settings, LogOut } from "lucide-react";
import { getCurrentAppUser, isStaffRole } from "@/lib/auth";
import { ACADEMY_WHATSAPP } from "@/lib/academy";
import { signOut } from "@/app/portal/actions";
import { StaffNav, type StaffNavItem } from "@/components/staff/StaffNav";

// Ported from specialminds.ae (app/staff/layout.tsx). The UAE workspace has
// the whole CRM in its sidebar; the Academy's is the IBT tab alone, with its
// sections as the navigation.
export const metadata: Metadata = { robots: { index: false, follow: false } };

const NAV: StaffNavItem[] = [
  { href: "/staff/ibt", label: "Enrolments", icon: <GraduationCap /> },
  { href: "/staff/ibt/nudges", label: "Nudges", icon: <BellRing /> },
  { href: "/staff/ibt/queries", label: "Student questions", icon: <MessageSquare /> },
  { href: "/staff/ibt/curriculum", label: "Curriculum", icon: <Clapperboard /> },
  { href: "/staff/ibt/questions", label: "Question bank", icon: <ListChecks /> },
  { href: "/staff/ibt/royalty", label: "Royalty", icon: <Wallet /> },
  { href: "/staff/ibt/settings", label: "Settings", icon: <Settings /> },
];

export default async function StaffLayout({ children }: { children: ReactNode }) {
  const appUser = await getCurrentAppUser();
  // The sign-in gate (proxy.ts) guarantees a session, so no app_users row
  // means an unlinked account, not an auth problem.
  if (!appUser) {
    return (
      <section className="shell py-20 text-center">
        <h1 className="text-3xl">Finishing your account setup</h1>
        <p className="prose-measure mx-auto mt-4 text-soft">Your sign-in worked, but no staff profile is linked to this account yet.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={ACADEMY_WHATSAPP} className="btn btn-primary" target="_blank" rel="noopener">Message us on WhatsApp</a>
          <form action={signOut}>
            <button className="btn btn-ghost text-ink" type="submit"><LogOut size={16} /> Sign out</button>
          </form>
        </div>
      </section>
    );
  }
  if (!isStaffRole(appUser.role)) redirect("/portal");
  if (appUser.suspended) {
    return (
      <section className="shell py-20 text-center">
        <h1 className="text-3xl">Account on hold</h1>
        <p className="prose-measure mx-auto mt-4 text-soft">Your staff access is currently suspended.</p>
      </section>
    );
  }

  const initials = (appUser.full_name ?? "Staff").split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="min-h-screen bg-paper lg:flex">
      <aside className="sticky top-0 flex h-screen w-full shrink-0 flex-col bg-amethyst-deep text-white lg:w-[248px]">
        <Link href="/staff/ibt" className="flex items-center gap-2 px-6 pb-2 pt-7">
          <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6 shrink-0 text-champagne" aria-hidden="true">
            <path d="M16 3c3.5 3 6.5 4.6 10 5-1 5.5-4 11-10 21C10 19 7 13.5 6 8c3.5-.4 6.5-2 10-5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <span className="font-display text-[1.05rem] font-semibold leading-tight">Special Minds Academy</span>
        </Link>
        <p className="px-6 pb-6 text-xs uppercase tracking-[0.12em] text-white/45">IBT staff workspace</p>

        <StaffNav items={NAV} />

        <div className="border-t border-white/10 px-4 py-4">
          <div className="flex items-center gap-3 px-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 font-display text-sm font-semibold">
              {initials || "S"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{appUser.full_name ?? "Staff"}</p>
              <p className="truncate text-xs capitalize text-white/50">{appUser.role.replace(/_/g, " ")}</p>
            </div>
            <form action={signOut}>
              <button type="submit" aria-label="Sign out" className="rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white">
                <LogOut size={16} />
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1180px] px-6 py-10 lg:px-10">{children}</div>
      </div>
    </div>
  );
}
