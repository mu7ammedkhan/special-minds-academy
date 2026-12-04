import Link from "next/link";
import { Users, PlayCircle, Award, Coins, AlertTriangle } from "lucide-react";
import { ibtDb } from "@/lib/ibt-portal.server";
import {
  COMPLETION_PERCENT,
  DEFAULT_COHORT,
  MIN_NET_FEE_AED,
  ROYALTY_AED,
  formatHours,
  type IbtLessonRow,
  type IbtModuleRow,
} from "@/lib/ibt-portal";
import { ActionForm } from "@/components/staff/ActionForm";
import { StatusSelectForm } from "@/components/staff/StatusSelectForm";
import { checkPendingPayments, grantEnrolment, updateEnrolmentStatus } from "./actions";

export const metadata = { title: "IBT Training", robots: { index: false } };

type AdminEnrolment = {
  enrolment_id: string;
  full_name: string | null;
  email: string | null;
  cohort: string;
  status: string;
  enrolled_at: string;
  net_fee_aed: number | null;
  required_lessons: number;
  required_lessons_completed: number;
  required_percent_watched: number;
  last_activity_at: string | null;
  final_assessment_passed_at: string | null;
  certificate_serial: string | null;
  certificate_issued_at: string | null;
  certificate_revoked_at: string | null;
  fee_refunded_at: string | null;
  is_qualifying: boolean;
  qualifies_on: string | null;
};

function relative(iso: string | null) {
  if (!iso) return "—";
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function Bar({ percent }: { percent: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-hairline">
        <div
          className={`h-full rounded-full ${percent >= COMPLETION_PERCENT ? "bg-bronze" : "bg-amethyst"}`}
          style={{ width: `${Math.min(100, Math.max(2, percent))}%` }}
        />
      </div>
      <span className="tabular-nums text-xs text-soft">{percent}%</span>
    </div>
  );
}

export default async function StaffIbtPage() {
  const db = await ibtDb();

  const [{ data: enrolments, error }, { data: modules }, { data: lessons }, { data: registrations }, { data: queue }] = await Promise.all([
    // p_cohort omitted — it defaults to null in SQL, meaning every cohort.
    db.rpc("ibt_admin_enrolments", {}),
    db.from("ibt_modules").select("*").order("position", { ascending: true }),
    db.from("ibt_lessons").select("*"),
    // Paid registrations with no enrolment yet are the actionable gap on this
    // page: someone has money in and no course access, usually because they
    // haven't created a portal account with the email they paid with.
    db.from("ibt_registrations").select("id, name, email, status, amount_paid, is_deposit, created_at").in("status", ["Paid", "Deposit Paid"]).order("created_at", { ascending: false }),
    // Unanswered student questions, surfaced as a count on the nav so they don't
    // sit unnoticed — an unanswered question is the fastest way to lose a student.
    db.rpc("ibt_query_queue", { p_only_open: true }),
  ]);

  const openQueries = ((queue as unknown[] | null) ?? []).length;

  const rows = (enrolments as AdminEnrolment[] | null) ?? [];
  const moduleRows = (modules as IbtModuleRow[] | null) ?? [];
  const lessonRows = (lessons as IbtLessonRow[] | null) ?? [];

  const publishedRequired = lessonRows.filter((l) => l.is_published && l.is_required);
  const publishedSeconds = lessonRows.filter((l) => l.is_published).reduce((s, l) => s + l.duration_seconds, 0);

  const active = rows.filter((r) => r.status === "Active").length;
  const qualifying = rows.filter((r) => r.is_qualifying);
  const pendingClearance = rows.filter((r) => r.certificate_issued_at && !r.is_qualifying && !r.certificate_revoked_at);
  const readyForCertificate = rows.filter(
    (r) => !r.certificate_issued_at && r.required_percent_watched >= COMPLETION_PERCENT && r.final_assessment_passed_at
  );

  const enrolledEmails = new Set(rows.map((r) => (r.email ?? "").toLowerCase()));
  const unlinked = ((registrations as { id: string; name: string; email: string | null; status: string; amount_paid: number; is_deposit: boolean }[] | null) ?? [])
    .filter((r) => !r.email || !enrolledEmails.has(r.email.toLowerCase()));

  return (
    <div className="grid gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">IBT Training</p>
          <h1 className="mt-2 text-3xl">Students &amp; progress</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/staff/ibt/nudges" className="btn btn-ghost text-ink">Nudges</Link>
          <Link href="/staff/ibt/queries" className="btn btn-ghost text-ink">
            Questions{openQueries ? ` (${openQueries})` : ""}
          </Link>
          <Link href="/staff/ibt/curriculum" className="btn btn-ghost text-ink">Curriculum</Link>
          <Link href="/staff/ibt/questions" className="btn btn-ghost text-ink">Question bank</Link>
          <Link href="/staff/ibt/settings" className="btn btn-ghost text-ink">Settings</Link>
          <Link href="/staff/ibt/royalty" className="btn btn-dark">Royalty ledger</Link>
        </div>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load enrolments: {error.message}. If this says the function doesn&apos;t exist, migration
          0036_ibt_learning_portal.sql hasn&apos;t been applied to this database yet.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Users, label: "Active students", value: String(active), note: `${rows.length} enrolled in total` },
          {
            icon: PlayCircle,
            label: "Course published",
            value: formatHours(publishedSeconds),
            note: `${publishedRequired.length} required lessons across ${moduleRows.filter((m) => m.is_published).length} modules`,
          },
          {
            icon: Award,
            label: "Ready to certify",
            value: String(readyForCertificate.length),
            note: `${COMPLETION_PERCENT}% watched + assessment passed`,
          },
          {
            icon: Coins,
            label: "Royalty accrued",
            value: `AED ${(qualifying.length * ROYALTY_AED).toLocaleString()}`,
            note: `${qualifying.length} qualifying · ${pendingClearance.length} in the 30-day window`,
          },
        ].map(({ icon: Icon, label, value, note }) => (
          <div key={label} className="card p-5">
            <Icon size={18} className="text-bronze" aria-hidden="true" />
            <p className="mt-3 text-xs uppercase tracking-[0.12em] text-soft">{label}</p>
            <p className="mt-1 font-display text-2xl">{value}</p>
            <p className="mt-1 text-xs text-soft">{note}</p>
          </div>
        ))}
      </div>

      {!publishedRequired.length && (
        <p className="card flex items-start gap-2 p-4 text-sm text-soft">
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
          No required lessons are published yet, so no student can make progress and no certificate can be issued.{" "}
          <Link href="/staff/ibt/curriculum" className="font-semibold text-bronze hover:underline">Set up the curriculum →</Link>
        </p>
      )}

      <div className="card p-6">
        <h2 className="text-lg">Grant course access</h2>
        <p className="mt-1 max-w-measure text-sm text-soft">
          A registration paid in full is linked automatically when the student creates their portal account with the same
          email. Use this for the rest: a deposit student who has settled the balance, someone who registered under a
          different address, or a scholarship place.
        </p>
        <ActionForm action={grantEnrolment} submitLabel="Grant access" pendingLabel="Granting…" className="mt-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              name="email"
              type="email"
              required
              placeholder="Student's account email"
              className="rounded-md border border-hairline px-3 py-2 sm:col-span-2"
            />
            <input
              name="net_fee_aed"
              type="number"
              min={0}
              step="0.01"
              placeholder={`Net fee retained (AED)`}
              className="rounded-md border border-hairline px-3 py-2"
            />
          </div>
          <input type="hidden" name="cohort" value={DEFAULT_COHORT} />
          <p className="mt-2 text-xs text-soft">
            Net fee is the Schedule 2(a) figure — what Special Minds actually receives and keeps. Below AED{" "}
            {MIN_NET_FEE_AED} no royalty is payable, so an accurate number here keeps the ledger honest.
          </p>
        </ActionForm>
      </div>

      <div className="card p-6">
        <h2 className="text-lg">Check pending payments</h2>
        <p className="mt-1 text-sm text-soft">
          A payment is recorded when the student comes back to the thank-you page. If someone paid and closed the tab
          before that, this asks Stripe or Ziina about every registration still pending and records the ones that went through.
        </p>
        <ActionForm action={checkPendingPayments} submitLabel="Check payments" pendingLabel="Checking…" className="mt-4" />
      </div>

      {!!unlinked.length && (
        <div className="card p-6">
          <h2 className="text-lg">Paid registrations with no course access</h2>
          <p className="mt-1 text-sm text-soft">
            {unlinked.length} {unlinked.length === 1 ? "person has" : "people have"} paid but can&apos;t reach the course
            yet — usually because they haven&apos;t created a portal account with the email they paid with.
          </p>
          <ul className="mt-4 grid gap-2">
            {unlinked.slice(0, 12).map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl2 border border-hairline p-3 text-sm">
                <span>
                  <span className="font-medium">{r.name}</span>
                  <span className="ml-2 text-soft">{r.email ?? "no email on file"}</span>
                </span>
                <span className="text-xs text-soft">
                  {r.status} · AED {Number(r.amount_paid).toLocaleString()}
                  {r.is_deposit ? " deposit" : ""}
                </span>
              </li>
            ))}
          </ul>
          {unlinked.length > 12 && <p className="mt-3 text-xs text-soft">…and {unlinked.length - 12} more.</p>}
        </div>
      )}

      <div className="card overflow-x-auto p-6">
        <h2 className="text-lg">Enrolments</h2>
        {!rows.length && <p className="mt-3 text-sm text-soft">No students are enrolled yet.</p>}
        {!!rows.length && (
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-soft">
                <th className="py-2 pr-4">Student</th>
                <th className="py-2 pr-4">Video coverage</th>
                <th className="py-2 pr-4">Lessons</th>
                <th className="py-2 pr-4">Assessment</th>
                <th className="py-2 pr-4">Certificate</th>
                <th className="py-2 pr-4">Last active</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.enrolment_id} className="border-b border-hairline last:border-0">
                  <td className="py-3 pr-4">
                    <Link href={`/staff/ibt/${r.enrolment_id}`} className="font-medium hover:underline">
                      {r.full_name ?? "Unnamed"}
                    </Link>
                    <span className="block text-xs text-soft">{r.email ?? "—"}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <Bar percent={Number(r.required_percent_watched)} />
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-soft">
                    {r.required_lessons_completed}/{r.required_lessons}
                  </td>
                  <td className="py-3 pr-4 text-soft">
                    {r.final_assessment_passed_at ? <span className="text-bronze">Passed</span> : "—"}
                  </td>
                  <td className="py-3 pr-4 text-soft">
                    {r.certificate_revoked_at ? (
                      <span className="text-danger">Revoked</span>
                    ) : r.is_qualifying ? (
                      <span className="text-bronze">Qualifying</span>
                    ) : r.certificate_issued_at ? (
                      <span title={r.qualifies_on ? `Qualifies ${new Date(r.qualifies_on).toLocaleDateString("en-GB")}` : undefined}>
                        Issued
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="py-3 pr-4 text-soft">{relative(r.last_activity_at)}</td>
                  <td className="py-3 pr-4">
                    <StatusSelectForm
                      action={updateEnrolmentStatus}
                      hidden={{ id: r.enrolment_id }}
                      defaultValue={r.status}
                      options={["Active", "Suspended", "Completed", "Revoked"]}
                    />
                  </td>
                  <td className="py-3 pr-4">
                    <Link href={`/staff/ibt/${r.enrolment_id}`} className="text-xs font-semibold text-bronze hover:underline">
                      Open
                    </Link>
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
