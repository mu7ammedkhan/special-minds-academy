"use client";

export function StatusSelectForm({
  action,
  hidden,
  options,
  defaultValue,
  name = "status",
}: {
  action: (formData: FormData) => void;
  hidden: Record<string, string>;
  options: string[];
  defaultValue: string;
  name?: string;
}) {
  return (
    <form action={action}>
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <select
        name={name}
        defaultValue={defaultValue}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="rounded-md border border-hairline px-2 py-1 text-xs"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </form>
  );
}
