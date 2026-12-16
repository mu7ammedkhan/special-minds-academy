import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { LogOut, GraduationCap } from "lucide-react";
import { getCurrentAppUser } from "@/lib/auth";
import { hasIbtAccess } from "@/lib/ibt-portal.server";
import { ACADEMY_WHATSAPP } from "@/lib/academy";
import { signOut } from "./actions";

export const metadata: Metadata = { robots: { index: false, follow: false } };

// Ported from specialminds.ae (app/portal/layout.tsx), cut down to the IBT
// course: the Academy portal is the course and nothing else.
export default async function PortalLayout({ children }: { children: ReactNode }) {
  const appUser = await getCurrentAppUser();
  // The sign-in gate (proxy.ts) guarantees a session here, so a missing
  // app_users row is an unfinished registration, not an auth problem.
  // Redirecting to /login would loop: /login sends signed-in people back here.
  if (!appUser) {
    return (
      <section className="shell py-20 text-center">
        <h1 className="text-3xl">Finishing your account setup</h1>
        <p className="prose-measure mx-auto mt-4 text-soft">
          Your sign-in worked, but your profile isn&apos;t linked yet. This is usually quick to fix — message us on WhatsApp and we&apos;ll sort it out.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={ACADEMY_WHATSAPP} className="btn btn-primary" target="_blank" rel="noopener">Message us on WhatsApp</a>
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
        <p className="prose-measure mx-auto mt-4 text-soft">Your course access is currently suspended. Please contact us to resolve this.</p>
      </section>
    );
  }

  const showTraining = await hasIbtAccess(appUser.id);

  return (
    <div className="bg-paper">
      <div className="border-b border-hairline bg-surface">
        <div className="shell flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="eyebrow">Student portal</p>
            <p className="truncate text-sm text-soft">Signed in as {appUser.full_name ?? "your account"}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {showTraining && (
              <Link href="/portal/training" className="btn btn-ghost px-4 text-xs text-ink">
                <GraduationCap size={15} /> IBT Training
              </Link>
            )}
            <form action={signOut}>
              <button className="btn btn-ghost px-4 text-xs text-ink" type="submit">
                <LogOut size={15} /> Sign out
              </button>
            </form>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
