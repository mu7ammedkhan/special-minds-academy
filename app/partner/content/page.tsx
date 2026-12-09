import { AlertTriangle, TrendingDown } from "lucide-react";
import { ibtDb } from "@/lib/ibt-portal.server";
import {
  LESSON_DROPOFF_THRESHOLD,
  formatDuration,
  formatHours,
  type LessonEngagementRow,
} from "@/lib/ibt-portal";

export const metadata = { title: "Content", robots: { index: false } };

export default async function PartnerContentPage() {
  const { data, error } = await (await ibtDb()).rpc("ibt_lesson_engagement", {});
  const rows = (data as LessonEngagementRow[] | null) ?? [];

  const dropoff = (l: LessonEngagementRow) =>
    l.students_started === 0 ? 0 : Math.round(((l.students_started - l.students_completed) / l.students_started) * 100);

  const problem = rows.filter((l) => l.students_started > 0 && dropoff(l) > LESSON_DROPOFF_THRESHOLD);
  const totalSeconds = rows.reduce((s, l) => s + l.duration_seconds, 0);
  const requiredSeconds = rows.filter((l) => l.is_required).reduce((s, l) => s + l.duration_seconds, 0);

  return (
    <div className="grid gap-8">
      <div>
        <p className="eyebrow">Instructor dashboard</p>
        <h1 className="mt-2 text-3xl">How your lessons are landing</h1>
        <p className="prose-measure mt-3 text-soft">
          Where students stop watching. A lesson lots of people start and few people finish is telling you something
          about that video — it might be too long, or assume something the earlier lessons never covered.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load engagement: {error.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Lessons published", value: String(rows.length) },
          { label: "Required coursework", value: formatHours(requiredSeconds) },
          { label: "Total recorded", value: formatHours(totalSeconds) },
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <p className="text-xs uppercase tracking-[0.12em] text-soft">{s.label}</p>
            <p className="mt-1 font-display text-2xl">{s.value}</p>
          </div>
        ))}
      </div>

      {!!problem.length && (
        <div className="card border-danger/30 p-6">
          <div className="flex items-center gap-2">
            <TrendingDown size={18} className="text-danger" aria-hidden="true" />
            <h2 className="text-xl text-danger">Losing students</h2>
          </div>
          <p className="mt-1 max-w-measure text-sm text-soft">
            More than {LESSON_DROPOFF_THRESHOLD}% of the people who start these don&apos;t finish them.
          </p>
          <ul className="mt-4 grid gap-3">
            {problem.map((l) => (
              <li key={l.lesson_id} className="rounded-xl2 border border-hairline p-4">
                <p className="text-sm font-medium">
                  {l.ordinal}. {l.lesson_title}
                </p>
                <p className="mt-1 text-xs text-soft">
                  {l.module_title} · {formatDuration(l.duration_seconds)} ·{" "}
                  <span className="font-semibold text-danger">{dropoff(l)}% drop off</span> · average coverage{" "}
                  {l.avg_coverage}%
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="card overflow-x-auto p-6">
        <h2 className="text-xl">Every lesson, in order</h2>
        <table className="mt-4 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-hairline text-soft">
              <th className="py-2 pr-3">#</th>
              <th className="py-2 pr-4">Lesson</th>
              <th className="py-2 pr-3">Length</th>
              <th className="py-2 pr-3">Started</th>
              <th className="py-2 pr-3">Finished</th>
              <th className="py-2 pr-3">Avg coverage</th>
              <th className="py-2 pr-3">Drop-off</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((l) => {
              const d = dropoff(l);
              return (
                <tr key={l.lesson_id} className="border-b border-hairline last:border-0">
                  <td className="py-3 pr-3 text-soft">{l.ordinal}</td>
                  <td className="py-3 pr-4">
                    <span className="font-medium">{l.lesson_title}</span>
                    <span className="block text-xs text-soft">
                      {l.module_title}
                      {!l.is_required && " · optional"}
                    </span>
                  </td>
                  <td className="py-3 pr-3 tabular-nums text-soft">{formatDuration(l.duration_seconds)}</td>
                  <td className="py-3 pr-3 tabular-nums text-soft">{l.students_started}</td>
                  <td className="py-3 pr-3 tabular-nums text-soft">{l.students_completed}</td>
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-hairline">
                        <div
                          className="h-full rounded-full bg-amethyst"
                          style={{ width: `${Math.min(100, Math.max(2, Number(l.avg_coverage)))}%` }}
                        />
                      </div>
                      <span className="tabular-nums text-xs text-soft">{l.avg_coverage}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-3 tabular-nums">
                    {l.students_started === 0 ? (
                      <span className="text-soft">—</span>
                    ) : (
                      <span className={d > LESSON_DROPOFF_THRESHOLD ? "font-semibold text-danger" : "text-soft"}>
                        {d}%
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
            {!rows.length && (
              <tr>
                <td colSpan={7} className="py-3 text-sm text-soft">No lessons published yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
