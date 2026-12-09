import { AlertTriangle, Clock } from "lucide-react";
import { ibtDb } from "@/lib/ibt-portal.server";
import { COMPLETION_PERCENT, STALLED_AFTER_DAYS, type InstructorStudentRow } from "@/lib/ibt-portal";

export const metadata = { title: "Students", robots: { index: false } };

function Bar({ percent }: { percent: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-hairline">
        <div
          className={`h-full rounded-full ${percent >= COMPLETION_PERCENT ? "bg-bronze" : "bg-amethyst"}`}
          style={{ width: `${Math.min(100, Math.max(2, percent))}%` }}
        />
      </div>
      <span className="tabular-nums text-xs text-soft">{percent}%</span>
    </div>
  );
}

export default async function PartnerStudentsPage() {
  const { data, error } = await (await ibtDb()).rpc("ibt_instructor_students", {});
  const rows = (data as InstructorStudentRow[] | null) ?? [];

  const stalled = rows.filter((r) => (r.days_quiet ?? 0) >= STALLED_AFTER_DAYS && !r.certified);

  return (
    <div className="grid gap-8">
      <div>
        <p className="eyebrow">Instructor dashboard</p>
        <h1 className="mt-2 text-3xl">Students</h1>
        <p className="prose-measure mt-3 text-soft">
          Everyone enrolled on your coursework, ordered by how far they&apos;ve got. Names and progress only — if
          somebody needs chasing, tell us and we&apos;ll reach out.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load students: {error.message}
        </p>
      )}

      {!!stalled.length && (
        <p className="card flex items-start gap-2 p-4 text-sm text-soft">
          <Clock size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
          <span>
            <strong className="text-ink">
              {stalled.length} {stalled.length === 1 ? "student has" : "students have"} gone quiet
            </strong>{" "}
            for {STALLED_AFTER_DAYS} days or more. Often it&apos;s a specific lesson they got stuck on — worth checking
            the questions queue and the content page.
          </span>
        </p>
      )}

      <div className="card overflow-x-auto p-6">
        <h2 className="text-lg">{rows.length} enrolled</h2>
        {!rows.length && !error && <p className="mt-3 text-sm text-soft">Nobody is enrolled yet.</p>}
        {!!rows.length && (
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-soft">
                <th className="py-2 pr-4">Student</th>
                <th className="py-2 pr-4">Coursework</th>
                <th className="py-2 pr-4">Lessons</th>
                <th className="py-2 pr-4">Assessment</th>
                <th className="py-2 pr-4">Certified</th>
                <th className="py-2 pr-4">Last active</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={`${r.student_name}-${r.enrolled_at}`} className="border-b border-hairline last:border-0">
                  <td className="py-3 pr-4">
                    <span className="font-medium">{r.student_name}</span>
                    <span className="block text-xs text-soft">
                      enrolled{" "}
                      {new Date(r.enrolled_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <Bar percent={Number(r.percent_watched)} />
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-soft">
                    {r.lessons_completed}/{r.lessons_total}
                  </td>
                  <td className="py-3 pr-4">
                    {r.assessment_passed ? (
                      <span className="font-semibold text-bronze">
                        Passed{r.assessment_score != null ? ` · ${r.assessment_score}%` : ""}
                      </span>
                    ) : r.attempts_taken > 0 ? (
                      <span className="text-danger">
                        {r.attempts_taken} {r.attempts_taken === 1 ? "attempt" : "attempts"}, not passed
                      </span>
                    ) : Number(r.percent_watched) >= COMPLETION_PERCENT ? (
                      <span className="text-soft">Ready to sit it</span>
                    ) : (
                      <span className="text-soft">—</span>
                    )}
                  </td>
                  <td className="py-3 pr-4 text-soft">{r.certified ? <span className="text-bronze">Yes</span> : "—"}</td>
                  <td className="py-3 pr-4 text-soft">
                    {r.days_quiet === null
                      ? "never started"
                      : r.days_quiet === 0
                        ? "today"
                        : `${r.days_quiet}d ago`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
