"use client";

/**
 * A single checkbox that submits its form the moment it changes — the checkbox
 * counterpart to StatusSelectForm, for the many places in /staff where a boolean
 * shouldn't need a separate Save button.
 */
export function CheckboxToggleForm({
  action,
  hidden,
  name,
  defaultChecked,
  onLabel,
  offLabel,
}: {
  action: (formData: FormData) => void;
  hidden: Record<string, string>;
  name: string;
  defaultChecked: boolean;
  onLabel: string;
  offLabel: string;
}) {
  return (
    <form action={action}>
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <label className="flex cursor-pointer items-center gap-2 text-xs">
        <input
          type="checkbox"
          name={name}
          defaultChecked={defaultChecked}
          onChange={(e) => e.currentTarget.form?.requestSubmit()}
        />
        {defaultChecked ? onLabel : offLabel}
      </label>
    </form>
  );
}
