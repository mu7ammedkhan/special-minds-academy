"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updatePassword, type ResetState } from "./actions";

const field = "rounded-xl border border-field bg-white px-4 py-3 text-base outline-none focus:border-amethyst";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-dark w-full justify-center py-4" disabled={pending}>
      {pending ? "Saving…" : "Save new password"}
    </button>
  );
}

export function ResetForm({ email }: { email: string }) {
  const [state, action] = useActionState<ResetState, FormData>(updatePassword, {});
  return (
    <form action={action} className="grid gap-4">
      {/* Lets password managers file the new password under the right account. */}
      <input type="email" name="username" value={email} autoComplete="username" readOnly hidden />
      <label className="grid gap-1.5 text-sm font-medium text-ink">
        New password
        <input name="password" type="password" required minLength={8} maxLength={200} autoComplete="new-password" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-ink">
        Confirm new password
        <input name="confirm" type="password" required minLength={8} maxLength={200} autoComplete="new-password" className={field} />
      </label>
      {state.error && <p className="text-sm text-danger" role="alert">{state.error}</p>}
      <Submit />
    </form>
  );
}
