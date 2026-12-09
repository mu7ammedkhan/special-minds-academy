import Link from "next/link";
import { ArrowLeft, AlertTriangle, Info, Upload } from "lucide-react";
import { getCurrentAppUser, isMasterAdmin } from "@/lib/auth";
import { getCohortConfig, ibtDb } from "@/lib/ibt-portal.server";
import {
  DEFAULT_COHORT,
  IBAO_TOPIC_AREAS,
  MIN_FINAL_QUESTIONS,
  MIN_QUESTIONS_PER_TOPIC_AREA,
  type IbtModuleRow,
  type IbtQuestionRow,
} from "@/lib/ibt-portal";
import { ActionForm } from "@/components/staff/ActionForm";
import { CheckboxToggleForm } from "@/components/staff/CheckboxToggleForm";
import { DeleteButton } from "@/components/staff/DeleteButton";
import { createQuestion, deleteQuestion, toggleQuestionPublished } from "../actions";

export const metadata = { title: "IBT Question Bank", robots: { index: false } };

const inputClass = "rounded-md border border-hairline px-3 py-2 text-sm";

export default async function IbtQuestionsPage() {
  const appUser = await getCurrentAppUser();
  const canDelete = isMasterAdmin(appUser?.role);
  const db = await ibtDb();

  const [{ data: questions, error }, { data: modules }, config] = await Promise.all([
    db.from("ibt_questions").select("*").eq("cohort", DEFAULT_COHORT).order("created_at", { ascending: false }),
    db.from("ibt_modules").select("*").eq("cohort", DEFAULT_COHORT).order("position"),
    getCohortConfig(),
  ]);

  const rows = (questions as IbtQuestionRow[] | null) ?? [];
  const moduleRows = (modules as IbtModuleRow[] | null) ?? [];
  const moduleName = new Map(moduleRows.map((m) => [m.id, m.title]));

  const finalA = rows.filter((q) => q.kind === "final" && q.variant === "A" && q.is_published);
  const finalB = rows.filter((q) => q.kind === "final" && q.variant === "B" && q.is_published);

  // Schedule 1's two floors, shown as coverage rather than enforced: the bank is
  // built up over time, and blocking a save at question 9 would be unhelpful.
  const perArea = IBAO_TOPIC_AREAS.map((area) => {
    const inArea = rows.filter(
      (q) => q.is_published && (q.topic_area === area || (q.module_id && moduleRows.find((m) => m.id === q.module_id)?.topic_area === area))
    );
    return { area, count: inArea.length };
  });
  const shortAreas = perArea.filter((a) => a.count < MIN_QUESTIONS_PER_TOPIC_AREA);

  return (
    <div className="grid gap-8">
      <div>
        <Link href="/staff/ibt" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Students &amp; progress
        </Link>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">IBT Training</p>
            <h1 className="mt-2 text-3xl">Question bank</h1>
          </div>
          <Link href="/staff/ibt/questions/import" className="btn btn-dark">
            <Upload size={16} /> Import from CSV
          </Link>
        </div>
        <p className="prose-measure mt-3 text-soft">
          The partner supplies these under Schedule 1: at least {MIN_QUESTIONS_PER_TOPIC_AREA} questions per topic area,
          and a final assessment of at least {MIN_FINAL_QUESTIONS} questions with an alternative version for re-sits.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load questions: {error.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Final — version A",
            value: `${finalA.length}`,
            note: finalA.length < MIN_FINAL_QUESTIONS ? `${MIN_FINAL_QUESTIONS - finalA.length} short of Schedule 1` : "meets Schedule 1",
            short: finalA.length < MIN_FINAL_QUESTIONS,
          },
          {
            label: "Final — version B (re-sits)",
            value: `${finalB.length}`,
            note: finalB.length === 0 ? "no re-sit paper yet" : `${finalB.length} published`,
            short: finalB.length === 0,
          },
          {
            label: "Serving per sitting",
            value: `${config?.final_question_count ?? 50}`,
            note: `pass mark ${config?.final_pass_mark ?? 80}%`,
            short: (config?.final_question_count ?? 50) > finalA.length,
          },
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <p className="text-xs uppercase tracking-[0.12em] text-soft">{s.label}</p>
            <p className="mt-1 font-display text-2xl">{s.value}</p>
            <p className={`mt-1 text-xs ${s.short ? "text-danger" : "text-bronze"}`}>{s.note}</p>
          </div>
        ))}
      </div>

      {(config?.final_question_count ?? 50) > finalA.length && (
        <p className="card flex items-start gap-2 p-4 text-sm">
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
          The final is set to serve {config?.final_question_count} questions but only {finalA.length} are published, so a
          sitting will be shorter than intended. Add questions, or lower the count in{" "}
          <Link href="/staff/ibt/settings" className="font-semibold text-bronze hover:underline">settings</Link>.
        </p>
      )}

      {!!shortAreas.length && (
        <p className="card flex items-start gap-2 p-4 text-sm text-soft">
          <Info size={16} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
          <span>
            Below Schedule 1&apos;s {MIN_QUESTIONS_PER_TOPIC_AREA}-per-area minimum:{" "}
            {shortAreas.map((a) => `${a.area} (${a.count})`).join(", ")}.
          </span>
        </p>
      )}

      <div className="card p-6">
        <h2 className="text-lg">Add a question</h2>
        <ActionForm action={createQuestion} submitLabel="Add question" className="mt-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <select name="kind" defaultValue="final" className={inputClass}>
              <option value="final">Final assessment</option>
              <option value="quiz">Module quiz</option>
            </select>
            <select name="variant" defaultValue="A" className={inputClass}>
              <option value="A">Version A (first sitting)</option>
              <option value="B">Version B (re-sits)</option>
            </select>
            <select name="topic_area" defaultValue="" className={inputClass}>
              <option value="">Topic area — required for final questions</option>
              {IBAO_TOPIC_AREAS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <select name="module_id" defaultValue="" className={inputClass}>
              <option value="">Module — required for quiz questions</option>
              {moduleRows.map((m) => (
                <option key={m.id} value={m.id}>{m.title}</option>
              ))}
            </select>
            <textarea name="prompt" required rows={2} placeholder="Question prompt" className={inputClass + " sm:col-span-2"} />
            <textarea
              name="options"
              required
              rows={4}
              placeholder={"Options — one per line, 2 to 8\nFirst option\nSecond option\nThird option"}
              className={inputClass}
            />
            <div className="grid gap-3">
              <input
                name="correct_index"
                type="number"
                min={1}
                max={8}
                required
                placeholder="Correct option number (1 = first line)"
                className={inputClass}
              />
              <input name="rationale" placeholder="One-line rationale (Schedule 1)" className={inputClass} />
              <input name="position" type="number" defaultValue={0} placeholder="Order (quizzes)" className={inputClass} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="is_published" defaultChecked /> Published
              </label>
            </div>
          </div>
          <input type="hidden" name="cohort" value={DEFAULT_COHORT} />
        </ActionForm>
      </div>

      <div className="card overflow-x-auto p-6">
        <h2 className="text-lg">{rows.length} questions</h2>
        {!rows.length && <p className="mt-3 text-sm text-soft">The bank is empty.</p>}
        {!!rows.length && (
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-soft">
                <th className="py-2 pr-3">Question</th>
                <th className="py-2 pr-3">Where</th>
                <th className="py-2 pr-3">Answer</th>
                <th className="py-2 pr-3">Published</th>
                {canDelete && <th className="py-2 pr-3"></th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((q) => (
                <tr key={q.id} className="border-b border-hairline align-top last:border-0">
                  <td className="py-3 pr-3">
                    <span className="font-medium">{q.prompt}</span>
                    <span className="mt-1 block text-xs text-soft">
                      {(q.options ?? []).length} options
                      {q.rationale ? ` · rationale set` : ` · no rationale`}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-xs text-soft">
                    {q.kind === "final" ? `Final · version ${q.variant}` : `Quiz · ${moduleName.get(q.module_id ?? "") ?? "—"}`}
                    {q.topic_area && <span className="block">{q.topic_area}</span>}
                  </td>
                  <td className="py-3 pr-3 text-xs">
                    <span className="font-semibold">{(q.options ?? [])[q.correct_index]}</span>
                    <span className="block text-soft">option {q.correct_index + 1}</span>
                  </td>
                  <td className="py-3 pr-3">
                    <CheckboxToggleForm
                      action={toggleQuestionPublished}
                      hidden={{ id: q.id }}
                      name="is_published"
                      defaultChecked={q.is_published}
                      onLabel="Live"
                      offLabel="Draft"
                    />
                  </td>
                  {canDelete && (
                    <td className="py-3 pr-3">
                      <DeleteButton
                        action={deleteQuestion}
                        hidden={{ id: q.id }}
                        confirmMessage={`Delete this question? Past attempts that included it keep their score, but the question disappears from their review. This can't be undone.`}
                        label="Delete question"
                      />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
