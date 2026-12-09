"use client";
import { Trash2 } from "lucide-react";

export function DeleteButton({
  action,
  hidden,
  confirmMessage,
  label,
}: {
  action: (formData: FormData) => void;
  hidden: Record<string, string>;
  confirmMessage: string;
  label: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmMessage)) e.preventDefault();
      }}
    >
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <button type="submit" aria-label={label} className="text-soft hover:text-danger">
        <Trash2 size={16} />
      </button>
    </form>
  );
}

// Detail-page counterpart to DeleteButton — a full "danger zone" section
// rather than an icon, since a whole-record delete on a detail page (as
// opposed to a list row) warrants clearer framing.
export function DangerZoneCard({
  action,
  hidden,
  confirmMessage,
  buttonLabel,
  description,
}: {
  action: (formData: FormData) => void;
  hidden: Record<string, string>;
  confirmMessage: string;
  buttonLabel: string;
  description: string;
}) {
  return (
    <section className="card border-danger/30 p-6">
      <h2 className="text-lg font-semibold text-danger">Danger zone</h2>
      <p className="mt-1 text-sm text-soft">{description}</p>
      <form
        action={action}
        className="mt-4"
        onSubmit={(e) => {
          if (!confirm(confirmMessage)) e.preventDefault();
        }}
      >
        {Object.entries(hidden).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}
        <button type="submit" className="btn btn-danger">
          {buttonLabel}
        </button>
      </form>
    </section>
  );
}
