import { AlertTriangle, Info } from "lucide-react";
import { ibtDb } from "@/lib/ibt-portal.server";
import {
  IBAO_TOPIC_AREAS,
  MIN_QUESTIONS_PER_TOPIC_AREA,
  TRIVIAL_QUESTION_THRESHOLD,
  WEAK_QUESTION_THRESHOLD,
  type ItemAnalysisRow,
  type TopicPerformanceRow,
} from "@/lib/ibt-portal";

export const metadata = { title: "Assessment", robots: { index: false } };

export default async function PartnerAssessmentPage() {
  const db = await ibtDb();
  const [{ data: items, error }, { data: topics }] = await Promise.all([
    db.rpc("ibt_item_analysis", {}),
    db.rpc("ibt_topic_performance", {}),
  ]);

  const rows = (items as ItemAnalysisRow[] | null) ?? [];
  const topicRows = (topics as TopicPerformanceRow[] | null) ?? [];

  const answered = rows.filter((r) => r.times_answered > 0);
  const weak = answered.filter((r) => (r.percent_correct ?? 100) < WEAK_QUESTION_THRESHOLD);
  const trivial = answered.filter((r) => (r.percent_correct ?? 0) >= TRIVIAL_QUESTION_THRESHOLD);
  const unused = rows.filter((r) => r.times_answered === 0 && r.is_published);

  // Schedule 1 asks for at least 10 questions per topic area.
  const thin = IBAO_TOPIC_AREAS.map((area) => {
    const row = topicRows.find((t) => t.topic_area === area);
    return { area, count: Number(row?.questions ?? 0) };
  }).filter((t) => t.count < MIN_QUESTIONS_PER_TOPIC_AREA);

  return (
    <div className="grid gap-8">
      <div>
        <p className="eyebrow">Instructor dashboard</p>
        <h1 className="mt-2 text-3xl">How your questions are performing</h1>
        <p className="prose-measure mt-3 text-soft">
          Across every submitted sitting. These are aggregates — how many people got each question right, never which
          people. A question almost nobody gets right is usually a problem with the question or with the video behind
          it, not with the students.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load the analysis: {error.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Questions in use", value: answered.length },
          { label: `Under ${WEAK_QUESTION_THRESHOLD}% correct`, value: weak.length, warn: !!weak.length },
          { label: `Over ${TRIVIAL_QUESTION_THRESHOLD}% correct`, value: trivial.length },
          { label: "Published, never served", value: unused.length },
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <p className="text-xs uppercase tracking-[0.12em] text-soft">{s.label}</p>
            <p className={`mt-1 font-display text-2xl ${s.warn ? "text-danger" : ""}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h2 className="text-xl">By IBAO topic area</h2>
        <p className="mt-1 text-sm text-soft">
          The level the coursework is accredited at. A weak area points at the teaching, not at one question.
        </p>
        <ul className="mt-5 grid gap-3">
          {topicRows.map((t) => {
            const pct = t.percent_correct;
            return (
              <li key={t.topic_area}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span>{t.topic_area}</span>
                  <span className="tabular-nums text-soft">
                    {pct === null ? "not yet answered" : `${pct}% correct`} · {t.questions}{" "}
                    {Number(t.questions) === 1 ? "question" : "questions"}
                  </span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-paper">
                  <div
                    className={`h-full rounded-full ${
                      pct === null ? "bg-hairline" : pct < WEAK_QUESTION_THRESHOLD ? "bg-danger" : pct < 75 ? "bg-apricot" : "bg-bronze"
                    }`}
                    style={{ width: `${pct ?? 0}%` }}
                  />
                </div>
              </li>
            );
          })}
          {!topicRows.length && <li className="text-sm text-soft">No questions in the bank yet.</li>}
        </ul>

        {!!thin.length && (
          <p className="mt-5 flex items-start gap-2 border-t border-hairline pt-4 text-sm text-soft">
            <Info size={16} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
            <span>
              Below the {MIN_QUESTIONS_PER_TOPIC_AREA}-per-area minimum your agreement sets:{" "}
              {thin.map((t) => `${t.area} (${t.count})`).join(", ")}.
            </span>
          </p>
        )}
      </div>

      {!!weak.length && (
        <div className="card border-danger/30 p-6">
          <h2 className="text-xl text-danger">Worth rewriting</h2>
          <p className="mt-1 max-w-measure text-sm text-soft">
            Under {WEAK_QUESTION_THRESHOLD}% correct. On a three-option question, guessing alone scores about 33% — so
            these aren&apos;t separating students who learned the material from students who didn&apos;t.
          </p>
          <ul className="mt-4 grid gap-3">
            {weak.map((q) => (
              <li key={q.question_id} className="rounded-xl2 border border-hairline p-4">
                <p className="text-sm font-medium">{q.prompt}</p>
                <p className="mt-1 text-xs text-soft">
                  {q.topic_area ?? "No topic area"} · {q.kind === "final" ? `final, version ${q.variant}` : "module quiz"} ·{" "}
                  <span className="font-semibold text-danger">{q.percent_correct}% correct</span> from{" "}
                  {q.times_answered} {q.times_answered === 1 ? "answer" : "answers"}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="card overflow-x-auto p-6">
        <h2 className="text-xl">Every question</h2>
        <p className="mt-1 text-sm text-soft">Hardest first. Questions nobody has answered yet sit at the bottom.</p>
        <table className="mt-4 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-hairline text-soft">
              <th className="py-2 pr-4">Question</th>
              <th className="py-2 pr-3">Where</th>
              <th className="py-2 pr-3">Answers</th>
              <th className="py-2 pr-3">Correct</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((q) => (
              <tr key={q.question_id} className="border-b border-hairline align-top last:border-0">
                <td className="py-3 pr-4">
                  <span className={q.is_published ? "" : "text-soft"}>{q.prompt}</span>
                  {!q.is_published && <span className="ml-2 text-xs text-soft">(draft)</span>}
                </td>
                <td className="py-3 pr-3 text-xs text-soft">
                  {q.topic_area ?? "—"}
                  <span className="block">{q.kind === "final" ? `final · ${q.variant}` : "quiz"}</span>
                </td>
                <td className="py-3 pr-3 tabular-nums text-soft">{q.times_answered}</td>
                <td className="py-3 pr-3 tabular-nums">
                  {q.percent_correct === null ? (
                    <span className="text-soft">—</span>
                  ) : (
                    <span
                      className={
                        q.percent_correct < WEAK_QUESTION_THRESHOLD
                          ? "font-semibold text-danger"
                          : q.percent_correct >= TRIVIAL_QUESTION_THRESHOLD
                            ? "text-soft"
                            : "text-bronze"
                      }
                    >
                      {q.percent_correct}%
                    </span>
                  )}
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={4} className="py-3 text-sm text-soft">No questions in the bank yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
