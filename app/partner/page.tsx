import Link from "next/link";
import {
  Users,
  GraduationCap,
  MessageCircleQuestion,
  TrendingUp,
  Award,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { ibtDb } from "@/lib/ibt-portal.server";
import {
  COMPLETION_PERCENT,
  LESSON_DROPOFF_THRESHOLD,
  WEAK_QUESTION_THRESHOLD,
  type InstructorOverview,
  type ItemAnalysisRow,
  type LessonEngagementRow,
} from "@/lib/ibt-portal";

export const metadata = { title: "Instructor", robots: { index: false } };

export default async function PartnerOverviewPage() {
  const db = await ibtDb();
  const [{ data: overviewData, error }, { data: items }, { data: lessons }] = await Promise.all([
    db.rpc("ibt_instructor_overview", {}),
    db.rpc("ibt_item_analysis", {}),
    db.rpc("ibt_lesson_engagement", {}),
  ]);

  const o = (overviewData as InstructorOverview | null) ?? ({} as InstructorOverview);
  const itemRows = (items as ItemAnalysisRow[] | null) ?? [];
  const lessonRows = (lessons as LessonEngagementRow[] | null) ?? [];

  // Only questions that have actually been answered by somebody can be judged.
  const weakQuestions = itemRows.filter(
    (q) => q.times_answered > 0 && (q.percent_correct ?? 100) < WEAK_QUESTION_THRESHOLD
  );
  const droppedLessons = lessonRows.filter(
    (l) =>
      l.students_started > 0 &&
      ((l.students_started - l.students_completed) / l.students_started) * 100 > LESSON_DROPOFF_THRESHOLD
  );

  const completionRate = o.students_total ? Math.round((o.certified / o.students_total) * 100) : 0;

  const tiles = [
    { icon: Users, label: "Students enrolled", value: o.students_total ?? 0, note: `${o.active_this_week ?? 0} active this week` },
    { icon: TrendingUp, label: "Average coursework", value: `${o.avg_coverage ?? 0}%`, note: `${o.in_progress ?? 0} in progress` },
    { icon: GraduationCap, label: "Passed the assessment", value: o.assessment_passed ?? 0, note: `${o.ready_for_final ?? 0} ready to sit it` },
    { icon: Award, label: "Certified", value: o.certified ?? 0, note: `${completionRate}% of everyone enrolled` },
  ];

  return (
    <div className="grid gap-8">
      <div>
        <p className="eyebrow">Instructor dashboard</p>
        <h1 className="mt-2 text-3xl">How the cohort is doing</h1>
        <p className="prose-measure mt-3 text-soft">
          Everything here is about the teaching: who is learning, who is stuck, and which of your questions and videos
          are working. Students appear by name and progress only.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load the dashboard: {error.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map(({ icon: Icon, label, value, note }) => (
          <div key={label} className="card p-5">
            <Icon size={18} className="text-bronze" aria-hidden="true" />
            <p className="mt-3 text-xs uppercase tracking-[0.12em] text-soft">{label}</p>
            <p className="mt-1 font-display text-3xl">{value}</p>
            <p className="mt-1 text-xs text-soft">{note}</p>
          </div>
        ))}
      </div>

      {/* The three things actually worth her attention, in priority order. */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/partner/questions" className="card p-6 transition hover:shadow-lift">
          <div className="flex items-center justify-between">
            <MessageCircleQuestion size={20} className="text-bronze" aria-hidden="true" />
            <ArrowRight size={16} className="text-soft" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-2xl">{o.open_questions ?? 0}</p>
          <p className="text-sm font-semibold">
            {o.open_questions === 1 ? "question waiting" : "questions waiting"}
          </p>
          <p className="mt-1 text-xs text-soft">
            {o.open_questions ? "A student is stuck right now." : "Nothing outstanding."}
          </p>
        </Link>

        <Link href="/partner/assessment" className="card p-6 transition hover:shadow-lift">
          <div className="flex items-center justify-between">
            <AlertTriangle size={20} className={weakQuestions.length ? "text-danger" : "text-soft"} aria-hidden="true" />
            <ArrowRight size={16} className="text-soft" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-2xl">{weakQuestions.length}</p>
          <p className="text-sm font-semibold">
            {weakQuestions.length === 1 ? "question underperforming" : "questions underperforming"}
          </p>
          <p className="mt-1 text-xs text-soft">
            Under {WEAK_QUESTION_THRESHOLD}% correct — likely unclear, or testing something the video doesn&apos;t cover.
          </p>
        </Link>

        <Link href="/partner/content" className="card p-6 transition hover:shadow-lift">
          <div className="flex items-center justify-between">
            <TrendingUp size={20} className={droppedLessons.length ? "text-danger" : "text-soft"} aria-hidden="true" />
            <ArrowRight size={16} className="text-soft" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-2xl">{droppedLessons.length}</p>
          <p className="text-sm font-semibold">
            {droppedLessons.length === 1 ? "lesson losing students" : "lessons losing students"}
          </p>
          <p className="mt-1 text-xs text-soft">
            More than {LESSON_DROPOFF_THRESHOLD}% start and don&apos;t finish.
          </p>
        </Link>
      </div>

      <div className="card p-6">
        <h2 className="text-xl">Where the cohort sits</h2>
        <p className="mt-1 text-sm text-soft">
          A student needs {COMPLETION_PERCENT}% of the coursework before the final assessment opens.
        </p>
        <ul className="mt-5 grid gap-3">
          {[
            { label: "Haven't started", value: o.not_started ?? 0, tone: "bg-hairline" },
            { label: "Working through the coursework", value: (o.in_progress ?? 0) - (o.ready_for_final ?? 0), tone: "bg-amethyst" },
            { label: `Past ${COMPLETION_PERCENT}%, assessment not passed`, value: o.ready_for_final ?? 0, tone: "bg-apricot" },
            { label: "Passed the assessment", value: o.assessment_passed ?? 0, tone: "bg-bronze" },
            { label: "Certified", value: o.certified ?? 0, tone: "bg-amethyst-deep" },
          ].map((row) => {
            const pct = o.students_total ? Math.round((Math.max(0, row.value) / o.students_total) * 100) : 0;
            return (
              <li key={row.label}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span>{row.label}</span>
                  <span className="tabular-nums text-soft">
                    {Math.max(0, row.value)} {o.students_total ? `· ${pct}%` : ""}
                  </span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-paper">
                  <div className={`h-full rounded-full ${row.tone}`} style={{ width: `${Math.max(pct, 0)}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="text-xs text-soft">
        Student contact details, course fees and everything else about Special Minds&apos; business are deliberately not
        shown here. If you need to reach a student, message us and we&apos;ll pass it on.
      </p>
    </div>
  );
}
