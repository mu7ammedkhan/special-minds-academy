import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { RegisterForm } from "./RegisterForm";

export const metadata: Metadata = { title: "Create your student account", robots: { index: false, follow: false } };

export default async function RegisterPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/portal");

  return (
    <section className="shell py-16 md:py-24">
      <div className="mx-auto max-w-md">
        <p className="eyebrow">Student account</p>
        <h1 className="mt-3 text-4xl leading-tight text-ink">Create your account</h1>
        <p className="mt-3 text-soft">For IBT students. Once you&apos;ve paid, your course opens as soon as you register with the same email.</p>
        <div className="card mt-8 p-6">
          <RegisterForm />
        </div>
        <p className="mt-6 text-center text-sm text-soft">
          Already registered? <Link href="/login" className="text-bronze underline underline-offset-2">Sign in</Link>
        </p>
      </div>
    </section>
  );
}
