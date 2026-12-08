"use client";
import { useActionState } from "react";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { signInWithPassword, type LoginState } from "./actions";

const field = "rounded-xl border border-field bg-white px-4 py-3 text-base outline-none focus:border-amethyst";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-dark w-full justify-center py-4" disabled={pending}>
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState<LoginState, FormData>(signInWithPassword, {});
  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="next" value={next} />
      <label className="grid gap-1.5 text-sm font-medium text-ink">
        Email
        <input name="email" type="email" required maxLength={160} autoComplete="email" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-ink">
        <span className="flex items-baseline justify-between">
          Password
          <Link href="/forgot-password" className="text-xs font-normal text-bronze underline underline-offset-2">Forgot password?</Link>
        </span>
        <input name="password" type="password" required maxLength={200} autoComplete="current-password" className={field} />
      </label>
      {state.error && <p className="text-sm text-danger" role="alert">{state.error}</p>}
      <Submit />
    </form>
  );
}
