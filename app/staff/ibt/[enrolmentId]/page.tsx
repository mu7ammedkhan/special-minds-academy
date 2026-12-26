import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle, Award } from "lucide-react";
import { getAttempts, ibtDb } from "@/lib/ibt-portal.server";
import {
  COMPLETION_PERCENT,
  MIN_NET_FEE_AED,
  ROYALTY_AED,
  buildCourseState,
  formatDuration,
  type IbtEnrolmentRow,
  type IbtLessonRow,
  type IbtModuleRow,
  type IbtProgressRow,
  type IbtRoyaltyRow,
} from "@/lib/ibt-portal";
import { ActionForm } from "@/components/staff/ActionForm";
import {
  issueCertificate,
  markFeeRefunded,
  recordAssessment,
  revokeCertificate,
  updateEnrolmentFee,
  updateEnrolmentNotes,
} from "../actions";

export const metadata = { title: "IBT Student", robots: { index: false } };

const inputClass = "rounded-md border border-hairline px-3 py-2 text-sm";

function Gate({ ok, label, detail }: { ok: boolean; label: string; detail?: string }) {
  return (
    <li className="flex items-start gap-2 py-1.5">
      {ok ? (
        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
      ) : (
        <Circle size={17} className="mt-0.5 shrink-0 text-soft" aria-hidden="true" />
      )}
      <span className="text-sm">
        <span className={ok ? "" : "text-soft"}>{label}</span>
        {detail && <span className="block text-xs text-soft">{detail}</span>}
      </span>
    </li>
  );
}

export default async function IbtStudentPage({ params: paramsP }: { params: Promise<{ enrolmentId: string }> }) {
  const params = await paramsP;
  const db = await ibtDb();

  const { data: enrolment } = await db.from("ibt_enrolments").select("*").eq("id", params.enrolmentId).maybeSingle();
  const e = enrolment as IbtEnrolmentRow | null;
  if (!e) notFound();

  const attempts = await getAttempts(e.id);

  const [{ data: appUser }, { data: royalty }, { data: modules }, { data: lessons }, { data: progress }, { data: events }] =
    await Promise.all([
      db.from("app_users").select("full_name, role").eq("id", e.app_user_id).maybeSingle(),
      db.from("ibt_royalty_ledger").select("*").eq("enrolment_id", e.id).maybeSingle(),
      db.from("ibt_modules").select("*").eq("cohort", e.cohort).eq("is_published", true).order("position"),
      db.from("ibt_lessons").select("*").eq("is_published", true).order("position").order("created_at"),
      db.from("ibt_lesson_progress").select("*").eq("enrolment_id", e.id),
      // The audit trail the partner is entitled to inspect under Clause 7. Last
      // 40 events is enough to see the shape of a session; the full history
      // stays in ibt_view_events.
      db.from("ibt_view_events").select("*").eq("enrolment_id", e.id).order("created_at", { ascending: false }).limit(40),
    ]);

  const moduleRows = (modules as IbtModuleRow[] | null) ?? [];
  const moduleIds = new Set(moduleRows.map((m) => m.id));
  const moduleNames = new Map(moduleRows.map((m) => [m.id, m.title]));
  const course = buildCourseState(
    moduleRows,
    ((lessons as IbtLessonRow[] | null) ?? []).filter((l) => moduleIds.has(l.module_id)),
    (progress as IbtProgressRow[] | null) ?? []
  );

  const r = royalty as IbtRoyaltyRow | null;
  const eventRows = (events as { id: number; kind: string; lesson_id: string; position_second: number | null; new_buckets: number; detail: string | null; created_at: string }[] | null) ?? [];
  const lessonTitles = new Map(course.lessons.map((l) => [l.id, l.title]));

  return (
    <div className="grid gap-8">
      <div>
        <Link href="/staff/ibt" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Students &amp; progress
        </Link>
        <p className="eyebrow mt-4">IBT Training · {e.cohort}</p>
        <h1 className="mt-2 text-3xl">{(appUser as { full_name: string | null } | null)?.full_name ?? "Unnamed student"}</h1>
        <p className="mt-2 text-sm text-soft">
          Enrolled {new Date(e.enrolled_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} ·
          status {e.status}
          {e.registration_id ? " · linked to a paid registration" : " · granted manually"}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid gap-6">
          <div className="card p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Video coverage</p>
                <p className="mt-1 font-display text-3xl">{course.requiredPercent}%</p>
                <p className="mt-1 text-sm text-soft">
                  {course.requiredCompleted} of {course.requiredLessons} required lessons complete · {COMPLETION_PERCENT}%
                  needed for a certificate
                </p>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-hairline">
              <div
                className={`h-full rounded-full ${course.requiredPercent >= COMPLETION_PERCENT ? "bg-bronze" : "bg-amethyst-deep"}`}
                style={{ width: `${Math.min(100, Math.max(1, course.requiredPercent))}%` }}
              />
            </div>

            <table className="mt-6 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-soft">
                  <th className="py-2 pr-3">Lesson</th>
                  <th className="py-2 pr-3">Watched</th>
                  <th className="py-2 pr-3">Coverage</th>
                  <th className="py-2 pr-3">Completed</th>
                </tr>
              </thead>
              <tbody>
                {course.lessons.map((l) => (
                  <tr key={l.id} className="border-b border-hairline last:border-0">
                    <td className="py-2.5 pr-3">
                      <span className={l.is_required ? "" : "text-soft"}>
                        {l.order}. {l.title}
                      </span>
                      {!l.is_required && <span className="ml-2 text-xs text-soft">optional</span>}
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums text-soft">
                      {formatDuration((l.progress?.watched_buckets?.length ?? 0) * 10)} / {formatDuration(l.duration_seconds)}
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums">{l.percent}%</td>
                    <td className="py-2.5 pr-3 text-soft">
                      {l.progress?.completed_at
                        ? new Date(l.progress.completed_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
                        : "—"}
                    </td>
                  </tr>
                ))}
                {!course.lessons.length && (
                  <tr>
                    <td colSpan={4} className="py-3 text-sm text-soft">No published lessons yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="card p-6">
            <h2 className="text-lg">Assessment attempts</h2>
            <p className="mt-1 text-sm text-soft">
              Every sitting, with the mark that was in force at the time. This is the Schedule 2(c) evidence — a stored
              attempt with per-question answers, rather than a checkbox someone ticked.
            </p>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-soft">
                  <th className="py-2 pr-3">Assessment</th>
                  <th className="py-2 pr-3">Attempt</th>
                  <th className="py-2 pr-3">Score</th>
                  <th className="py-2 pr-3">Pass mark</th>
                  <th className="py-2 pr-3">Sat</th>
                </tr>
              </thead>
              <tbody>
                {attempts.map((a) => (
                  <tr key={a.id} className="border-b border-hairline last:border-0">
                    <td className="py-2.5 pr-3">
                      {a.kind === "final" ? "Final assessment" : moduleNames.get(a.module_id ?? "") ?? "Module quiz"}
                      {a.kind === "final" && a.variant !== "A" && (
                        <span className="ml-2 text-xs text-soft">version {a.variant}</span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums text-soft">{a.attempt_number}</td>
                    <td className="py-2.5 pr-3 tabular-nums">
                      {a.submitted_at ? (
                        <span className={a.passed ? "font-semibold text-bronze" : "text-danger"}>
                          {a.score}%{a.passed ? " · passed" : " · failed"}
                        </span>
                      ) : (
                        <span className="text-soft">in progress</span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums text-soft">{a.pass_mark}%</td>
                    <td className="py-2.5 pr-3 text-soft">
                      {a.submitted_at
                        ? new Date(a.submitted_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
                        : "—"}
                    </td>
                  </tr>
                ))}
                {!attempts.length && (
                  <tr>
                    <td colSpan={5} className="py-3 text-sm text-soft">No assessment attempts yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="card p-6">
            <h2 className="text-lg">Recent activity</h2>
            <p className="mt-1 text-sm text-soft">
              The raw view log. &quot;Throttled&quot; means the player reported more coverage than wall-clock time allowed
              and the excess was discarded — a handful is normal after a stall; a pattern of them is worth a look.
            </p>
            <ul className="mt-4 grid gap-1 text-sm">
              {eventRows.map((ev) => (
                <li key={ev.id} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline py-1.5 last:border-0">
                  <span>
                    <span className={ev.kind === "throttled" || ev.kind === "rejected" ? "text-danger" : ev.kind === "complete" ? "text-bronze" : "text-soft"}>
                      {ev.kind}
                    </span>
                    <span className="ml-2">{lessonTitles.get(ev.lesson_id) ?? "—"}</span>
                    {ev.detail && <span className="ml-2 text-xs text-soft">({ev.detail})</span>}
                  </span>
                  <span className="text-xs text-soft">
                    +{ev.new_buckets} · {new Date(ev.created_at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                  </span>
                </li>
              ))}
              {!eventRows.length && <li className="text-soft">No activity recorded yet.</li>}
            </ul>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="card p-6">
            <div className="flex items-center gap-2">
              <Award size={18} className="text-bronze" aria-hidden="true" />
              <h2 className="text-lg">Qualifying Completion</h2>
            </div>
            <p className="mt-1 text-sm text-soft">
              Schedule 2 of the partner agreement. All five must hold before the AED {ROYALTY_AED} royalty accrues.
            </p>
            <ul className="mt-3">
              <Gate
                ok={!!r?.fee_ok}
                label={`Net fee at least AED ${MIN_NET_FEE_AED}`}
                detail={r?.net_fee_aed != null ? `Recorded: AED ${Number(r.net_fee_aed).toLocaleString()}` : "Not recorded yet"}
              />
              <Gate
                ok={!!r?.video_ok}
                label={`${COMPLETION_PERCENT}% of required video watched`}
                detail={
                  e.certificate_video_percent != null
                    ? `${e.certificate_video_percent}% — frozen when the certificate was issued (live: ${course.requiredPercent}%)`
                    : `Currently ${course.requiredPercent}%`
                }
              />
              <Gate
                ok={!!r?.assessment_ok}
                label="Final assessment passed"
                detail={
                  e.final_assessment_passed_at
                    ? `Passed ${new Date(e.final_assessment_passed_at).toLocaleDateString("en-GB")}${e.final_assessment_score != null ? ` · ${e.final_assessment_score}%` : ""}`
                    : "Not recorded"
                }
              />
              <Gate
                ok={!!r?.certificate_ok}
                label="Certificate issued"
                detail={e.certificate_serial ?? "Not issued"}
              />
              <Gate
                ok={!!r?.clearance_ok}
                label="30 days clear of refund or revocation"
                detail={
                  e.certificate_issued_at
                    ? `Qualifies ${new Date(new Date(e.certificate_issued_at).getTime() + 30 * 86_400_000).toLocaleDateString("en-GB")}`
                    : "Starts when the certificate is issued"
                }
              />
            </ul>
            <p className={`mt-3 text-sm font-semibold ${r?.is_qualifying ? "text-bronze" : "text-soft"}`}>
              {r?.is_qualifying ? `Qualifying — AED ${ROYALTY_AED} accrued` : "Not yet qualifying"}
            </p>
          </div>

          <div className="card p-6">
            <h2 className="text-lg">Net fee retained</h2>
            <ActionForm action={updateEnrolmentFee} submitLabel="Save" variant="ghost" hidden={{ id: e.id }}>
              <input
                name="net_fee_aed"
                type="number"
                min={0}
                step="0.01"
                defaultValue={e.net_fee_aed ?? ""}
                placeholder="AED"
                className={inputClass + " w-full"}
              />
              <p className="mt-2 text-xs text-soft">
                What Special Minds actually received and kept for this enrolment — after payment fees, and including a
                deposit plus any balance settled separately.
              </p>
            </ActionForm>
          </div>

          <div className="card p-6">
            <h2 className="text-lg">Final assessment</h2>
            <form action={recordAssessment} className="mt-3 grid gap-3">
              <input type="hidden" name="id" value={e.id} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="passed" defaultChecked={!!e.final_assessment_passed_at} /> Passed at or above
                the pass mark
              </label>
              <input
                name="score"
                type="number"
                min={0}
                max={100}
                step="0.1"
                defaultValue={e.final_assessment_score ?? ""}
                placeholder="Score %"
                className={inputClass}
              />
              <button type="submit" className="btn btn-ghost w-fit text-ink">Save</button>
            </form>
            <p className="mt-2 text-xs text-soft">
              Recorded by hand until the quiz engine is built — the mark itself comes from the partner&apos;s marked
              assessment.
            </p>
          </div>

          <div className="card p-6">
            <h2 className="text-lg">Certificate</h2>
            {e.certificate_issued_at && !e.certificate_revoked_at ? (
              <>
                <p className="mt-2 text-sm">
                  Issued {new Date(e.certificate_issued_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                </p>
                <p className="text-xs text-soft">Serial {e.certificate_serial}</p>
                <form action={revokeCertificate} className="mt-4" onSubmit={undefined}>
                  <input type="hidden" name="id" value={e.id} />
                  <button type="submit" className="btn btn-danger">
                    Revoke certificate
                  </button>
                </form>
              </>
            ) : e.certificate_revoked_at ? (
              <p className="mt-2 text-sm text-danger">
                Revoked {new Date(e.certificate_revoked_at).toLocaleDateString("en-GB")}. No royalty is payable.
              </p>
            ) : (
              <ActionForm
                action={issueCertificate}
                submitLabel="Issue certificate"
                pendingLabel="Issuing…"
                hidden={{ id: e.id }}
                confirm="Issuing a certificate starts the 30-day clock and commits Special Minds to the AED 150 partner royalty. Continue?"
                className="mt-3"
              >
                <p className="text-sm text-soft">
                  Only available once the {COMPLETION_PERCENT}% video requirement and the assessment pass are both
                  recorded.
                </p>
              </ActionForm>
            )}
          </div>

          <div className="card p-6">
            <h2 className="text-lg">Refund / chargeback</h2>
            {e.fee_refunded_at ? (
              <>
                <p className="mt-2 text-sm text-danger">
                  Marked refunded {new Date(e.fee_refunded_at).toLocaleDateString("en-GB")}.
                </p>
                <form action={markFeeRefunded} className="mt-3">
                  <input type="hidden" name="id" value={e.id} />
                  <input type="hidden" name="clear" value="1" />
                  <button type="submit" className="btn btn-ghost text-ink">Clear</button>
                </form>
              </>
            ) : (
              <form action={markFeeRefunded} className="mt-3">
                <input type="hidden" name="id" value={e.id} />
                <p className="text-sm text-soft">
                  Record a refund, chargeback or reversal. This removes the enrolment from the royalty ledger.
                </p>
                <button type="submit" className="btn btn-ghost mt-3 text-ink">Mark refunded</button>
              </form>
            )}
          </div>

          <div className="card p-6">
            <h2 className="text-lg">Internal notes</h2>
            <form action={updateEnrolmentNotes} className="mt-3 grid gap-3">
              <input type="hidden" name="id" value={e.id} />
              <textarea name="notes" defaultValue={e.notes ?? ""} rows={4} className={inputClass} />
              <button type="submit" className="btn btn-ghost w-fit text-ink">Save notes</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
