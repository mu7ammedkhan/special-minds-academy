"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2 } from "lucide-react";
import { requestPasswordReset, type ForgotState } from "./actions";

const field = "rounded-xl border border-field bg-white px-4 py-3 text-base outline-none focus:border-amethyst";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-dark w-full justify-center py-4" disabled={pending}>
      {pending ? "Sending…" : "Send reset link"}
    </button>
  );
}

export function ForgotForm() {
  const [state, action] = useActionState<ForgotState, FormData>(requestPasswordReset, {});
  if (state.sent) {
    return (
      <div className="grid gap-3 py-4 text-center" role="status">
        <CheckCircle2 size={40} className="mx-auto text-bronze" aria-hidden="true" />
        <p className="font-display text-2xl text-ink">Check your email</p>
        <p className="text-soft">
          If that email has a student account, we&apos;ve sent it a link to choose a new password. Open it on this
          device, in this browser. It can take a minute or two — check your spam folder too.
        </p>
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
        Email
        <input name="email" type="email" required maxLength={160} autoComplete="email" className={field} />
      </label>
      {state.error && <p className="text-sm text-danger" role="alert">{state.error}</p>}
      <Submit />
    </form>
  );
}
