import Link from "next/link";
import { ArrowLeft, AlertTriangle, Download } from "lucide-react";
import { ibtDb } from "@/lib/ibt-portal.server";
import { COMPLETION_PERCENT, MIN_NET_FEE_AED, ROYALTY_AED, type IbtRoyaltyRow } from "@/lib/ibt-portal";

export const metadata = { title: "IBT Royalty Ledger", robots: { index: false } };

// Clause 7: "a statement showing Certificates issued, Qualifying Completions,
// the Royalty accrued, any clawbacks". This page is that statement, generated
// from the Portal's own records rather than reassembled by hand each month.
function monthKey(iso: string) {
  return iso.slice(0, 7);
}

function monthLabel(key: string) {
  return new Date(`${key}-01T00:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

function Tick({ ok }: { ok: boolean }) {
  return <span className={ok ? "text-bronze" : "text-soft"}>{ok ? "✓" : "—"}</span>;
}

export default async function IbtRoyaltyPage() {
  const { data, error } = await (await ibtDb())
    .from("ibt_royalty_ledger")
    .select("*")
    .order("certificate_issued_at", { ascending: false, nullsFirst: false });

  const rows = (data as IbtRoyaltyRow[] | null) ?? [];
  const qualifying = rows.filter((r) => r.is_qualifying);

  // A Qualifying Completion "occurs on the day condition (e) is satisfied and
  // falls into that month's statement" — Schedule 2. So statements are grouped
  // by certificate date + 30 days, not by certificate date.
  const byMonth = new Map<string, IbtRoyaltyRow[]>();
  for (const r of qualifying) {
    if (!r.qualifies_on) continue;
    const key = monthKey(r.qualifies_on);
    byMonth.set(key, [...(byMonth.get(key) ?? []), r]);
  }
  const months = [...byMonth.keys()].sort().reverse();

  const issued = rows.filter((r) => r.certificate_issued_at && !r.certificate_revoked_at);
  // Still counting down Schedule 2(e): a live certificate whose 30 days aren't
  // up yet. Distinct from one blocked on a fee or assessment gate, which no
  // amount of waiting will clear.
  const inWindow = issued.filter(
    (r) => !r.fee_refunded_at && !r.is_qualifying && r.qualifies_on && new Date(r.qualifies_on) > new Date()
  );
  const clawbacks = rows.filter((r) => r.certificate_issued_at && (r.certificate_revoked_at || r.fee_refunded_at));

  return (
    <div className="grid gap-8">
      <div>
        <Link href="/staff/ibt" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Students &amp; progress
        </Link>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">IBT Training</p>
            <h1 className="mt-2 text-3xl">Royalty ledger</h1>
          </div>
          {/* A file download from a route handler, so a plain link, not <Link>. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/staff/ibt/royalty/export" className="btn btn-dark">
            <Download size={16} /> Export all as CSV
          </a>
        </div>
        <p className="prose-measure mt-3 text-soft">
          Schedule 2 of the fulfilment-partner agreement, evaluated against the Portal&apos;s own records. AED{" "}
          {ROYALTY_AED} per Qualifying Completion, payable in the month condition (e) is satisfied — 30 days after the
          certificate is issued, clear of any refund or revocation.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load the ledger: {error.message}. If the view doesn&apos;t exist, migration
          0036_ibt_learning_portal.sql hasn&apos;t been applied yet.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Certificates issued", value: String(issued.length) },
          { label: "Qualifying completions", value: String(qualifying.length) },
          { label: "Royalty accrued to date", value: `AED ${(qualifying.length * ROYALTY_AED).toLocaleString()}` },
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <p className="text-xs uppercase tracking-[0.12em] text-soft">{s.label}</p>
            <p className="mt-1 font-display text-2xl">{s.value}</p>
          </div>
        ))}
      </div>

      {!!inWindow.length && (
        <p className="card p-4 text-sm text-soft">
          {inWindow.length} {inWindow.length === 1 ? "certificate is" : "certificates are"} still inside the 30-day
          clearance window and will qualify unless refunded or revoked first.
        </p>
      )}

      <div className="grid gap-6">
        {months.map((key) => {
          const monthRows = byMonth.get(key) ?? [];
          return (
            <div key={key} className="card overflow-x-auto p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-xl">{monthLabel(key)}</h2>
                <div className="flex flex-wrap items-baseline gap-4">
                  <p className="font-display text-lg">
                    AED {(monthRows.length * ROYALTY_AED).toLocaleString()}
                    <span className="ml-2 text-sm font-normal text-soft">
                      {monthRows.length} × AED {ROYALTY_AED}
                    </span>
                  </p>
                  <a
                    href={`/staff/ibt/royalty/export?month=${key}`}
                    className="text-xs font-semibold text-bronze hover:underline"
                  >
                    Export this statement
                  </a>
                </div>
              </div>
              <table className="mt-4 w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline text-soft">
                    <th className="py-2 pr-4">Student</th>
                    <th className="py-2 pr-4">Certificate</th>
                    <th className="py-2 pr-4">Qualified</th>
                    <th className="py-2 pr-4">Net fee</th>
                    <th className="py-2 pr-4">Coverage</th>
                    <th className="py-2 pr-4">Royalty</th>
                  </tr>
                </thead>
                <tbody>
                  {monthRows.map((r) => (
                    <tr key={r.enrolment_id} className="border-b border-hairline last:border-0">
                      <td className="py-3 pr-4">
                        <Link href={`/staff/ibt/${r.enrolment_id}`} className="font-medium hover:underline">
                          {r.full_name ?? "Unnamed"}
                        </Link>
                      </td>
                      <td className="py-3 pr-4 text-xs text-soft">{r.certificate_serial}</td>
                      <td className="py-3 pr-4 text-soft">
                        {r.qualifies_on ? new Date(r.qualifies_on).toLocaleDateString("en-GB") : "—"}
                      </td>
                      <td className="py-3 pr-4 tabular-nums text-soft">
                        AED {Number(r.net_fee_aed ?? 0).toLocaleString()}
                      </td>
                      <td className="py-3 pr-4 tabular-nums text-soft">{r.required_percent_watched}%</td>
                      <td className="py-3 pr-4 tabular-nums">AED {ROYALTY_AED}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
        {!months.length && !error && (
          <p className="card p-6 text-sm text-soft">
            No Qualifying Completions yet. A student reaches one by watching {COMPLETION_PERCENT}% of the required video,
            passing the final assessment on a paid enrolment of at least AED {MIN_NET_FEE_AED}, and holding an issued
            certificate for 30 days.
          </p>
        )}
      </div>

      <div className="card overflow-x-auto p-6">
        <h2 className="text-lg">Every enrolment, gate by gate</h2>
        <p className="mt-1 text-sm text-soft">
          The working behind each figure above — useful when the partner asks why a student they taught isn&apos;t on the
          statement.
        </p>
        <table className="mt-4 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-hairline text-soft">
              <th className="py-2 pr-4">Student</th>
              <th className="py-2 pr-3">Fee</th>
              <th className="py-2 pr-3">90% video</th>
              <th className="py-2 pr-3">Assessment</th>
              <th className="py-2 pr-3">Certificate</th>
              <th className="py-2 pr-3">30-day clear</th>
              <th className="py-2 pr-3">Qualifying</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.enrolment_id} className="border-b border-hairline last:border-0">
                <td className="py-3 pr-4">
                  <Link href={`/staff/ibt/${r.enrolment_id}`} className="hover:underline">
                    {r.full_name ?? "Unnamed"}
                  </Link>
                </td>
                <td className="py-3 pr-3"><Tick ok={r.fee_ok} /></td>
                <td className="py-3 pr-3">
                  <Tick ok={r.video_ok} />
                  <span className="ml-2 text-xs tabular-nums text-soft">{r.required_percent_watched}%</span>
                </td>
                <td className="py-3 pr-3"><Tick ok={r.assessment_ok} /></td>
                <td className="py-3 pr-3"><Tick ok={r.certificate_ok} /></td>
                <td className="py-3 pr-3"><Tick ok={r.clearance_ok} /></td>
                <td className="py-3 pr-3 font-semibold">
                  {r.is_qualifying ? <span className="text-bronze">Yes</span> : <span className="text-soft">No</span>}
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={7} className="py-3 text-sm text-soft">No enrolments yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {!!clawbacks.length && (
        <p className="card p-4 text-sm text-soft">
          Clause 7 clawbacks: {clawbacks.length} issued certificate{clawbacks.length === 1 ? " has" : "s have"} since been
          refunded or revoked. If a royalty was already paid on one, deduct it from the next statement.
        </p>
      )}
    </div>
  );
}
