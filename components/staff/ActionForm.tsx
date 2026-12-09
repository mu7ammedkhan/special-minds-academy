"use client";
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import { AlertCircle, Check } from "lucide-react";

export type ActionState = { ok?: boolean; error?: string; message?: string };

function Submit({ label, pendingLabel, variant = "dark", confirm }: {
  label: string;
  pendingLabel?: string;
  variant?: "dark" | "primary" | "ghost";
  confirm?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`btn ${variant === "primary" ? "btn-primary" : variant === "ghost" ? "btn-ghost text-ink" : "btn-dark"} disabled:opacity-60`}
      onClick={(e) => {
        // Confirmation lives on the button rather than the form's onSubmit so
        // it still fires for actions triggered by a single button in a form
        // that has several.
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
    >
      {pending ? pendingLabel ?? "Saving…" : label}
    </button>
  );
}

/**
 * Wraps a `(prevState, formData)` server action so a staff page can stay a
 * server component while still showing why an action was refused.
 *
 * Several IBT actions refuse on purpose — issuing a certificate before the
 * Schedule 2 gates are met, granting access to an email with no account — and a
 * refusal the operator can't see is worse than no validation at all.
 */
export function ActionForm({
  action,
  children,
  submitLabel,
  pendingLabel,
  variant,
  confirm,
  className,
  hidden,
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  children?: ReactNode;
  submitLabel: string;
  pendingLabel?: string;
  variant?: "dark" | "primary" | "ghost";
  confirm?: string;
  className?: string;
  hidden?: Record<string, string>;
}) {
  const [state, formAction] = useActionState<ActionState, FormData>(action, {});

  return (
    <form action={formAction} className={className}>
      {Object.entries(hidden ?? {}).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      {children}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Submit label={submitLabel} pendingLabel={pendingLabel} variant={variant} confirm={confirm} />
        {state.error && (
          <p className="flex items-start gap-1.5 text-sm text-danger">
            <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" /> {state.error}
          </p>
        )}
        {state.ok && state.message && (
          <p className="flex items-center gap-1.5 text-sm text-bronze">
            <Check size={15} aria-hidden="true" /> {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
