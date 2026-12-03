import Link from "next/link";
import { ArrowLeft, MessageCircleQuestion, Pin, AlertTriangle } from "lucide-react";
import { ibtDb } from "@/lib/ibt-portal.server";
import type { IbtQueryQueueRow } from "@/lib/ibt-portal";
import { ActionForm } from "@/components/staff/ActionForm";
import { answerQuery } from "../actions";

export const metadata = { title: "IBT Questions", robots: { index: false } };

export default async function IbtQueriesPage({ searchParams: searchParamsP }: { searchParams: Promise<{ all?: string }> }) {
  const searchParams = await searchParamsP;
  const showAll = searchParams.all === "1";

  const { data, error } = await (await ibtDb()).rpc("ibt_query_queue", { p_only_open: !showAll });
  const rows = (data as IbtQueryQueueRow[] | null) ?? [];
  const open = rows.filter((r) => !r.answered_at);

  return (
    <div className="grid gap-8">
      <div>
        <Link href="/staff/ibt" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Students &amp; progress
        </Link>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">IBT Training</p>
            <h1 className="mt-2 text-3xl">Student questions</h1>
          </div>
          <Link href={showAll ? "/staff/ibt/queries" : "/staff/ibt/queries?all=1"} className="btn btn-ghost text-ink">
            {showAll ? "Show unanswered only" : "Show answered too"}
          </Link>
        </div>
        <p className="prose-measure mt-3 text-soft">
          Questions students ask on a lesson. Under Clause 4 academic support is the partner&apos;s responsibility, so
          these are theirs to answer — they can see and answer this same queue from their own login.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load questions: {error.message}
        </p>
      )}

      <div className="card p-5">
        <p className="flex items-center gap-2 text-sm">
          <MessageCircleQuestion size={18} className="text-bronze" aria-hidden="true" />
          <span className="font-semibold">{open.length}</span> waiting for an answer
        </p>
      </div>

      {!rows.length && !error && (
        <p className="card p-6 text-sm text-soft">
          {showAll ? "No questions have been asked yet." : "Nothing waiting — every question has been answered."}
        </p>
      )}

      <div className="grid gap-4">
        {rows.map((q) => (
          <div key={q.id} className="card p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="font-semibold">{q.student_name ?? "Student"}</p>
                <p className="text-xs text-soft">
                  {q.module_title ? `${q.module_title} · ` : ""}
                  {q.lesson_title ?? "Lesson removed"} ·{" "}
                  {new Date(q.created_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {q.is_pinned && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-bronze">
                    <Pin size={12} aria-hidden="true" /> Shown to all students
                  </span>
                )}
                <Link href={`/staff/ibt/${q.enrolment_id}`} className="text-xs font-semibold text-bronze hover:underline">
                  Open student
                </Link>
              </div>
            </div>

            <p className="mt-4 rounded-xl2 border border-hairline bg-paper p-4 text-sm">{q.body}</p>

            {q.answered_at ? (
              <div className="mt-4">
                <p className="text-xs uppercase tracking-[0.12em] text-soft">
                  Answered {new Date(q.answered_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                </p>
                <p className="mt-2 text-sm">{q.answer}</p>
                <details className="mt-3">
                  <summary className="cursor-pointer text-xs font-semibold text-bronze">Revise this answer</summary>
                  <ActionForm
                    action={answerQuery}
                    submitLabel="Update answer"
                    variant="ghost"
                    hidden={{ id: q.id }}
                    className="mt-3"
                  >
                    <textarea
                      name="answer"
                      rows={4}
                      defaultValue={q.answer ?? ""}
                      className="w-full rounded-md border border-hairline px-3 py-2 text-sm"
                    />
                    <label className="mt-2 flex items-center gap-2 text-sm">
                      <input type="checkbox" name="pin" defaultChecked={q.is_pinned} /> Show this answer to every student
                      on the lesson
                    </label>
                  </ActionForm>
                </details>
              </div>
            ) : (
              <ActionForm action={answerQuery} submitLabel="Send answer" hidden={{ id: q.id }} className="mt-4">
                <textarea
                  name="answer"
                  required
                  rows={4}
                  placeholder="Answer the student…"
                  className="w-full rounded-md border border-hairline px-3 py-2 text-sm"
                />
                <label className="mt-2 flex items-center gap-2 text-sm">
                  <input type="checkbox" name="pin" /> Show this answer to every student on the lesson
                </label>
              </ActionForm>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
