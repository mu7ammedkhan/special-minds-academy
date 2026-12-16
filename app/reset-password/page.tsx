import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ResetForm } from "./ResetForm";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false, follow: false } };

// Reached from the reset email: the callback has already signed them in.
export default async function ResetPasswordPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/forgot-password?error=expired");

  return (
    <section className="shell py-16 md:py-24">
      <div className="mx-auto max-w-md">
        <p className="eyebrow">Student login</p>
        <h1 className="mt-3 text-4xl leading-tight text-ink">Choose a new password</h1>
        <p className="mt-3 text-soft">For {user.email}. At least 8 characters.</p>
        <div className="card mt-8 p-6">
          <ResetForm email={user.email ?? ""} />
        </div>
      </div>
    </section>
  );
}
