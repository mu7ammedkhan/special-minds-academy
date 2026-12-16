import type { Metadata } from "next";
import Link from "next/link";
import { ACADEMY_WHATSAPP } from "@/lib/academy";
import { ForgotForm } from "./ForgotForm";

export const metadata: Metadata = { title: "Forgot your password?", robots: { index: false, follow: false } };

export default async function ForgotPasswordPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <section className="shell py-16 md:py-24">
      <div className="mx-auto max-w-md">
        <p className="eyebrow">Student login</p>
        <h1 className="mt-3 text-4xl leading-tight text-ink">Forgot your password?</h1>
        <p className="mt-3 text-soft">Enter the email you signed up with and we&apos;ll send you a link to choose a new one.</p>
        {error === "expired" && (
          <p className="mt-6 rounded-xl bg-apricot/20 p-3 text-sm text-ink" role="alert">
            That reset link has expired, was already used, or was opened in a different browser. Request a new one below.
          </p>
        )}
        <div className="card mt-8 p-6">
          <ForgotForm />
        </div>
        <p className="mt-6 text-center text-sm text-soft">
          Remembered it?{" "}
          <Link href="/login" className="text-bronze underline underline-offset-2">Sign in</Link>
          {" "}— or{" "}
          <a href={ACADEMY_WHATSAPP} className="text-bronze underline underline-offset-2" target="_blank" rel="noopener">message us on WhatsApp</a>.
        </p>
      </div>
    </section>
  );
}
