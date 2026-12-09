"use client";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import Link from "next/link";
import { AlertCircle, Check } from "lucide-react";
import {
  importQuestionsFromCsv,
  parseQuestionCsv,
  type ImportState,
  type ParseState,
} from "./actions";

// Not `as const`: that narrows each entry to its own literal type, and TS then
// rejects `f.required` on the members that don't carry the key.
const FIELDS: { key: string; label: string; required?: boolean }[] = [
  { key: "prompt", label: "Prompt", required: true },
  { key: "options", label: "Options", required: true },
  { key: "correct", label: "Correct answer", required: true },
  { key: "rationale", label: "Rationale" },
  { key: "topic_area", label: "Topic area" },
  { key: "variant", label: "Variant" },
  { key: "kind", label: "Kind" },
];

/** Matches a header against the field key or label, ignoring case and punctuation. */
function autoMatch(field: { key: string; label: string }, headers: string[]) {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const targets = [norm(field.key), norm(field.label)];
  const exact = headers.find((h) => targets.includes(norm(h)));
  if (exact) return exact;
  // "Correct answer" should also catch "answer", "key", "correct_option".
  const loose = headers.find((h) => targets.some((t) => norm(h).includes(t) || t.includes(norm(h))));
  return loose ?? "";
}

function Submit({ label, pendingLabel, variant = "dark" }: { label: string; pendingLabel: string; variant?: "dark" | "primary" }) {
  const { pending } = useFormStatus();
  return (
    <button
      className={`btn ${variant === "primary" ? "btn-primary" : "btn-dark"} w-fit disabled:opacity-60`}
      disabled={pending}
    >
      {pending ? pendingLabel : label}
    </button>
  );
}

const inputClass = "rounded-md border border-hairline px-3 py-2 text-sm";

export function ImportQuestionsForm() {
  const [parseState, parseAction] = useActionState<ParseState, FormData>(parseQuestionCsv, {});
  const [importState, importAction] = useActionState<ImportState, FormData>(importQuestionsFromCsv, {});

  if (importState.imported !== undefined) {
    return (
      <div className="card p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Check size={18} className="text-bronze" aria-hidden="true" /> Import complete
        </h2>
        <p className="mt-2 text-sm">
          Added <strong>{importState.imported}</strong> question{importState.imported === 1 ? "" : "s"}.
          {!!importState.skipped && ` Skipped ${importState.skipped}.`}
        </p>
        {!!importState.problems?.length && (
          <>
            <p className="mt-4 text-sm font-semibold">Rows that were skipped</p>
            <ul className="mt-2 grid gap-1 text-sm text-soft">
              {importState.problems.map((p, i) => (
                <li key={i}>· {p}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-soft">
              Fix these in the spreadsheet and import just those rows again — the ones above are already in.
            </p>
          </>
        )}
        <Link href="/staff/ibt/questions" className="btn btn-dark mt-5 w-fit">Back to the question bank</Link>
      </div>
    );
  }

  if (!parseState.headers) {
    return (
      <form action={parseAction} className="card grid gap-4 p-6">
        <label className="grid min-w-0 gap-1 text-sm">
          Paste CSV
          <textarea
            name="csv_text"
            rows={10}
            placeholder={
              "prompt,options,correct,rationale,topic_area,variant\n" +
              'What does ABA stand for?,Applied Behaviour Analysis|Advanced Behavioural Assessment,1,ABA is Applied Behaviour Analysis.,Behavioural basics,A'
            }
            className={inputClass + " font-mono text-xs"}
          />
        </label>
        <label className="grid min-w-0 gap-1 text-sm">
          …or choose a .csv file
          <input type="file" name="csv_file" accept=".csv,text/csv" className="text-sm" />
        </label>
        {parseState.error && (
          <p className="flex items-start gap-1.5 text-sm text-danger">
            <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" /> {parseState.error}
          </p>
        )}
        <Submit label="Read the CSV" pendingLabel="Reading…" />
      </form>
    );
  }

  return (
    <form action={importAction} className="grid gap-6">
      <input type="hidden" name="csv_payload" value={parseState.text ?? ""} />

      <div className="card p-6">
        <h2 className="text-lg">Match your columns</h2>
        <p className="mt-1 text-sm text-soft">
          {parseState.rowCount} data row{parseState.rowCount === 1 ? "" : "s"} found. Prompt, options and the correct
          answer are required; the rest fall back to the defaults below.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <label key={f.key} className="grid min-w-0 gap-1 text-sm">
              {f.label}
              {f.required && <span className="text-soft"> — required</span>}
              <select
                name={`map_${f.key}`}
                defaultValue={autoMatch(f, parseState.headers!)}
                className={inputClass}
                required={f.required}
              >
                <option value="">{f.required ? "— choose a column —" : "— not in my CSV —"}</option>
                {parseState.headers!.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-lg">How to read the rows</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <label className="grid min-w-0 gap-1 text-sm">
            Options separator
            <input name="separator" defaultValue="|" className={inputClass} />
            <span className="text-xs text-soft">All options live in one cell, split on this.</span>
          </label>
          <label className="grid min-w-0 gap-1 text-sm">
            Default kind
            <select name="default_kind" defaultValue="final" className={inputClass}>
              <option value="final">Final assessment</option>
            </select>
            <span className="text-xs text-soft">Module quizzes are added per module, not imported.</span>
          </label>
          <label className="grid min-w-0 gap-1 text-sm">
            Default variant
            <select name="default_variant" defaultValue="A" className={inputClass}>
              <option value="A">A — first sitting</option>
              <option value="B">B — re-sits</option>
            </select>
          </label>
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm">
          <input type="checkbox" name="publish_now" /> Publish immediately
          <span className="text-xs text-soft">Leave off to review them first.</span>
        </label>
      </div>

      <div className="card overflow-x-auto p-6">
        <h2 className="text-lg">First few rows</h2>
        <table className="mt-3 w-full text-left text-xs">
          <thead>
            <tr className="border-b border-hairline text-soft">
              {parseState.headers!.map((h) => (
                <th key={h} className="py-2 pr-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {parseState.sample!.map((row, i) => (
              <tr key={i} className="border-b border-hairline last:border-0">
                {parseState.headers!.map((_, j) => (
                  <td key={j} className="max-w-[16rem] truncate py-2 pr-3">{row[j]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {importState.error && (
        <p className="flex items-start gap-1.5 text-sm text-danger">
          <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" /> {importState.error}
        </p>
      )}

      <Submit label={`Import ${parseState.rowCount} rows`} pendingLabel="Importing…" variant="primary" />
    </form>
  );
}
