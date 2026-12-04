"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2 } from "lucide-react";
import { registerAccount, type RegisterState } from "./actions";

const field = "rounded-xl border border-field bg-white px-4 py-3 text-base outline-none focus:border-amethyst";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-dark w-full justify-center py-4" disabled={pending}>
      {pending ? "Creating your account…" : "Create account"}
    </button>
  );
}

export function RegisterForm() {
  const [state, action] = useActionState<RegisterState, FormData>(registerAccount, {});
  if (state.needsConfirmation) {
    return (
      <div className="grid gap-3 py-4 text-center" role="status">
        <CheckCircle2 size={40} className="mx-auto text-bronze" aria-hidden="true" />
        <p className="font-display text-2xl text-ink">Check your email</p>
        <p className="text-soft">We&apos;ve sent you a link to confirm your account. Open it on this device to go straight to your course.</p>
      </div>
    );
  }
  return (
    <form action={action} className="relative grid gap-4">
      {/* Hidden from people and screen readers; bots fill it, and the server drops those. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium text-ink">
        Full name
        <input name="name" required maxLength={120} autoComplete="name" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-ink">
        Email
        <input name="email" type="email" required maxLength={160} autoComplete="email" className={field} />
        <span className="text-xs font-normal text-soft">Use the email you paid with — that&apos;s how your course unlocks.</span>
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-ink">
        Phone / WhatsApp <span className="font-normal text-soft">(optional)</span>
        <input name="phone" type="tel" maxLength={32} autoComplete="tel" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-ink">
        Password
        <input name="password" type="password" required minLength={8} maxLength={200} autoComplete="new-password" className={field} />
      </label>
      {state.error && <p className="text-sm text-danger" role="alert">{state.error}</p>}
      <Submit />
    </form>
  );
}
