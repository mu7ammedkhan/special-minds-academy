import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LogOut, Eye } from "lucide-react";
import { getCurrentAppUser } from "@/lib/auth";
import { getPartnerContext, ibtDb } from "@/lib/ibt-portal.server";
import { SITE } from "@/lib/site";
import { signOut } from "@/app/portal/actions";

export const metadata: Metadata = { robots: { index: false, follow: false } };

const NAV: [string, string][] = [
  ["/partner", "Overview"],
  ["/partner/questions", "Questions"],
  ["/partner/students", "Students"],
  ["/partner/assessment", "Assessment"],
  ["/partner/content", "Content"],
  ["/partner/statement", "Royalty statement"],
];

export default async function PartnerLayout({ children }: { children: ReactNode }) {
  const appUser = await getCurrentAppUser();
  // Middleware guarantees a session for /partner/*, so a missing app_users row
  // is an unfinished registration rather than an auth problem — same reasoning
  // as the portal and staff layouts.
  if (!appUser) redirect("/login");

  const ctx = await getPartnerContext(appUser.id, appUser.role);

  if (!ctx.allowed) {
    return (
      <section className="shell py-20 text-center">
        <h1 className="text-3xl">Not an instructor account</h1>
        <p className="prose-measure mx-auto mt-4 text-soft">
          This area is for the practitioners who teach and sign off our IBT coursework. If you&apos;re a student, your
          course is in your portal.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/portal" className="btn btn-primary">Go to my portal</Link>
          <form action={signOut}>
            <button className="btn btn-ghost text-ink" type="submit"><LogOut size={16} /> Sign out</button>
          </form>
        </div>
      </section>
    );
  }

  if (appUser.suspended) {
    return (
      <section className="shell py-20 text-center">
        <h1 className="text-3xl">Account on hold</h1>
        <p className="prose-measure mx-auto mt-4 text-soft">Your instructor access is currently suspended.</p>
      </section>
    );
  }

  // Surfaced in the nav so an unanswered question can't sit unnoticed — under
  // Clause 4 academic support is the partner's responsibility.
  const { data: queue } = await (await ibtDb()).rpc("ibt_query_queue", { p_only_open: true });
  const openQuestions = ((queue as unknown[] | null) ?? []).length;

  return (
    <div className="min-h-screen bg-paper">
      <div className="border-b border-hairline bg-amethyst-deep text-white">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <Link href="/partner" className="font-sans font-bold uppercase tracking-[0.18em] text-[0.85rem]">
              {SITE.name} — Instructor
            </Link>
            <p className="mt-1 text-xs text-white/60">
              {ctx.displayName ?? appUser.full_name ?? "Instructor"}
              {ctx.cohort ? ` · ${ctx.cohort}` : ""}
              {ctx.isStaffPreview && " · staff preview"}
            </p>
          </div>
          <form action={signOut}>
            <button className="btn btn-ghost text-white" type="submit"><LogOut size={16} /> Sign out</button>
          </form>
        </div>
        <div className="shell flex flex-wrap gap-1 pb-3">
          {NAV.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-3 py-1.5 text-sm text-white/80 hover:bg-white/10 hover:text-white"
            >
              {label}
              {href === "/partner/questions" && openQuestions > 0 && (
                <span className="ml-1.5 rounded-full bg-champagne px-1.5 py-0.5 text-[0.65rem] font-bold text-amethyst-deep">
                  {openQuestions}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {ctx.isStaffPreview && (
        <div className="border-b border-hairline bg-surface">
          <p className="shell flex items-center gap-2 py-2 text-xs text-soft">
            <Eye size={13} aria-hidden="true" />
            You&apos;re staff — this is exactly what the instructor sees. No fees, no contact details, no other part of
            the business.
          </p>
        </div>
      )}

      <div className="shell py-10">{children}</div>
    </div>
  );
}
