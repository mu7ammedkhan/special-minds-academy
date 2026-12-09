import Link from "next/link";
import { ArrowLeft, MessageCircle, AlertTriangle, Clock } from "lucide-react";
import { ibtDb } from "@/lib/ibt-portal.server";
import { COMPLETION_PERCENT, STALLED_AFTER_DAYS } from "@/lib/ibt-portal";
import { SITE } from "@/lib/site";

export const metadata = { title: "IBT Nudges", robots: { index: false } };

type AdminEnrolment = {
  enrolment_id: string;
  full_name: string | null;
  email: string | null;
  status: string;
  enrolled_at: string;
  required_lessons: number;
  required_lessons_completed: number;
  required_percent_watched: number;
  last_activity_at: string | null;
  final_assessment_passed_at: string | null;
  certificate_issued_at: string | null;
};

function daysSince(iso: string | null) {
  if (!iso) return null;
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
}

/**
 * Composes the nudge. WhatsApp rather than email because that is the channel this
 * business actually runs on — every other contact route on the site is a wa.me
 * link — and because a message that names the real number of lessons left is the
 * difference between a nudge and spam.
 */
function whatsappLink(row: AdminEnrolment) {
  const left = Math.max(0, row.required_lessons - row.required_lessons_completed);
  const first = (row.full_name ?? "").trim().split(/\s+/)[0];

  const body = !row.last_activity_at
    ? `Hi${first ? ` ${first}` : ""}, you're enrolled on the IBT coursework but haven't started yet. Everything's ready whenever you are — shall I walk you through getting in?`
    : row.required_percent_watched >= COMPLETION_PERCENT && !row.final_assessment_passed_at
      ? `Hi${first ? ` ${first}` : ""}, you've finished the IBT coursework — only the final assessment is left before your certificate. Want to book a time to sit it?`
      : `Hi${first ? ` ${first}` : ""}, you're ${row.required_percent_watched}% through the IBT coursework with ${left} lesson${left === 1 ? "" : "s"} to go. Anything blocking you? Happy to help.`;

  return `${SITE.contact.whatsapp}?text=${encodeURIComponent(body)}`;
}

export default async function IbtNudgesPage() {
  const { data, error } = await (await ibtDb()).rpc("ibt_admin_enrolments", {});
  const rows = (data as AdminEnrolment[] | null) ?? [];

  // Only people who can still act. A certified student has nothing left to do,
  // and a suspended or revoked enrolment shouldn't be chased.
  const actionable = rows.filter((r) => r.status === "Active" && !r.certificate_issued_at);

  const neverStarted = actionable.filter((r) => !r.last_activity_at);
  const stalled = actionable
    .filter((r) => r.last_activity_at && (daysSince(r.last_activity_at) ?? 0) >= STALLED_AFTER_DAYS)
    .sort((a, b) => (daysSince(b.last_activity_at) ?? 0) - (daysSince(a.last_activity_at) ?? 0));
  // Finished watching, hasn't sat the assessment — the closest anyone is to a
  // certificate, and therefore to a Qualifying Completion.
  const awaitingAssessment = actionable.filter(
    (r) => r.required_percent_watched >= COMPLETION_PERCENT && !r.final_assessment_passed_at
  );
  const onTrack = actionable.filter(
    (r) => r.last_activity_at && (daysSince(r.last_activity_at) ?? 0) < STALLED_AFTER_DAYS
  );

  const groups = [
    {
      key: "assessment",
      title: "One step from a certificate",
      note: `Watched ${COMPLETION_PERCENT}% or more but haven't passed the final assessment. Chase these first — they're the closest to a completion.`,
      rows: awaitingAssessment,
      tone: "text-bronze",
    },
    {
      key: "stalled",
      title: `Gone quiet for ${STALLED_AFTER_DAYS}+ days`,
      note: "Started, then stopped. This is where completions are usually lost.",
      rows: stalled,
      tone: "text-danger",
    },
    {
      key: "never",
      title: "Never started",
      note: "Enrolled but no recorded activity at all. Often a sign-in problem rather than a motivation one — worth asking.",
      rows: neverStarted,
      tone: "text-danger",
    },
  ];

  return (
    <div className="grid gap-8">
      <div>
        <Link href="/staff/ibt" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Students &amp; progress
        </Link>
        <p className="eyebrow mt-4">IBT Training</p>
        <h1 className="mt-2 text-3xl">Who needs a nudge</h1>
        <p className="prose-measure mt-3 text-soft">
          Every royalty, certificate and placement is downstream of one number: how many enrolled students actually
          finish. This is that number, broken into the people you can still do something about — each with a message
          already written, naming their real progress.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load enrolments: {error.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "One step away", value: awaitingAssessment.length },
          { label: `Quiet ${STALLED_AFTER_DAYS}+ days`, value: stalled.length },
          { label: "Never started", value: neverStarted.length },
          { label: "Active this week", value: onTrack.length },
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <p className="text-xs uppercase tracking-[0.12em] text-soft">{s.label}</p>
            <p className="mt-1 font-display text-2xl">{s.value}</p>
          </div>
        ))}
      </div>

      {groups.map((g) => (
        <div key={g.key} className="card p-6">
          <h2 className={`text-xl ${g.tone}`}>{g.title}</h2>
          <p className="mt-1 max-w-measure text-sm text-soft">{g.note}</p>

          {!g.rows.length ? (
            <p className="mt-4 text-sm text-soft">Nobody in this group.</p>
          ) : (
            <ul className="mt-4 grid gap-2">
              {g.rows.map((r) => {
                const quiet = daysSince(r.last_activity_at);
                return (
                  <li
                    key={r.enrolment_id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl2 border border-hairline p-4"
                  >
                    <div className="min-w-0">
                      <Link href={`/staff/ibt/${r.enrolment_id}`} className="font-medium hover:underline">
                        {r.full_name ?? "Unnamed"}
                      </Link>
                      <p className="text-xs text-soft">
                        {r.email ?? "no email"} · {r.required_percent_watched}% ·{" "}
                        {r.required_lessons_completed}/{r.required_lessons} lessons
                        {quiet !== null && (
                          <>
                            {" · "}
                            <span className="inline-flex items-center gap-1">
                              <Clock size={11} aria-hidden="true" />
                              quiet {quiet}d
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                    <a
                      href={whatsappLink(r)}
                      target="_blank"
                      rel="noopener"
                      className="btn btn-ghost shrink-0 text-ink"
                    >
                      <MessageCircle size={15} /> Message
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ))}

      <p className="text-xs text-soft">
        Messages open WhatsApp with the text pre-filled — nothing is sent until you send it. Automating this on a
        schedule is the obvious next step; see docs/IBT_PORTAL.md.
      </p>
    </div>
  );
}
