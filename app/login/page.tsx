import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ACADEMY_WHATSAPP } from "@/lib/academy";
import { safeNext } from "@/lib/safe-next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Student login", robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next: rawNext, error } = await searchParams;
  const next = safeNext(rawNext);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect(next);

  return (
    <section className="shell py-16 md:py-24">
      <div className="mx-auto max-w-md">
        <p className="eyebrow">Student login</p>
        <h1 className="mt-3 text-4xl leading-tight text-ink">Sign in to your course</h1>
        <p className="mt-3 text-soft">Your lessons, progress, assessments and certificate.</p>
        {error === "auth" && (
          <p className="mt-6 rounded-xl bg-apricot/20 p-3 text-sm text-ink" role="alert">
            That sign-in link has expired or was already used. Sign in below, or register again.
          </p>
        )}
        <div className="card mt-8 p-6">
          <LoginForm next={next} />
        </div>
        <p className="mt-6 text-center text-sm text-soft">
          New here?{" "}
          <Link href="/register" className="text-bronze underline underline-offset-2">Create your student account</Link>
          {" "}— or{" "}
          <a href={ACADEMY_WHATSAPP} className="text-bronze underline underline-offset-2" target="_blank" rel="noopener">message us on WhatsApp</a>.
        </p>
      </div>
    </section>
  );
}
