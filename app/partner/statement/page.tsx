import { Coins, FileText, AlertTriangle } from "lucide-react";
import { ibtDb } from "@/lib/ibt-portal.server";
import { ROYALTY_AED } from "@/lib/ibt-portal";

export const metadata = { title: "Royalty statement", robots: { index: false } };

type StatementRow = {
  month: string | null;
  enrolment_id: string;
  student_name: string | null;
  certificate_serial: string | null;
  certificate_issued_at: string | null;
  qualifies_on: string | null;
  percent_watched: number | null;
  assessment_score: number | null;
  is_qualifying: boolean | null;
  royalty_aed: number | null;
};

/**
 * The Clause 7 statement, from the partner's side: Certificates issued,
 * Qualifying Completions, Royalty accrued, over the preceding 12 months.
 *
 * Everything comes from ibt_partner_statement(), which enforces both the
 * authorisation and the data minimisation — this page couldn't widen the scope
 * if it tried, because the underlying tables aren't readable by a partner
 * account. Note what is absent: the course fee, what Special Minds retains, and
 * any student contact detail. She sees what she is paid on, not what was earned.
 */
export default async function PartnerStatementPage() {
  const { data, error } = await (await ibtDb()).rpc("ibt_partner_statement", {});
  const rows = (data as StatementRow[] | null) ?? [];

  const qualifying = rows.filter((r) => r.is_qualifying);
  const pending = rows.filter((r) => !r.is_qualifying);

  const byMonth = new Map<string, StatementRow[]>();
  for (const r of qualifying) {
    const key = r.month ?? "unscheduled";
    byMonth.set(key, [...(byMonth.get(key) ?? []), r]);
  }
  const months = [...byMonth.keys()].sort().reverse();

  const monthLabel = (key: string) =>
    key === "unscheduled"
      ? "Not yet scheduled"
      : new Date(`${key}-01T00:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <div className="grid gap-8">
      <div>
        <p className="eyebrow">Instructor dashboard</p>
        <h1 className="mt-2 text-3xl">Royalty statement</h1>
        <p className="prose-measure mt-3 text-soft">
          Certificates issued in the last 12 months, and which have become Qualifying Completions. A completion
          qualifies 30 days after its certificate is issued, provided the fee wasn&apos;t refunded and the certificate
          wasn&apos;t revoked.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load the statement: {error.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: FileText, label: "Certificates issued", value: String(rows.length) },
          { icon: FileText, label: "Qualifying completions", value: String(qualifying.length) },
          { icon: Coins, label: "Royalty accrued", value: `AED ${(qualifying.length * ROYALTY_AED).toLocaleString()}` },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="card p-5">
            <Icon size={18} className="text-bronze" aria-hidden="true" />
            <p className="mt-3 text-xs uppercase tracking-[0.12em] text-soft">{label}</p>
            <p className="mt-1 font-display text-2xl">{value}</p>
          </div>
        ))}
      </div>

      {months.map((key) => {
        const monthRows = byMonth.get(key) ?? [];
        return (
          <div key={key} className="card overflow-x-auto p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-xl">{monthLabel(key)}</h2>
              <p className="font-display text-lg">
                AED {(monthRows.length * ROYALTY_AED).toLocaleString()}
                <span className="ml-2 text-sm font-normal text-soft">
                  {monthRows.length} × AED {ROYALTY_AED}
                </span>
              </p>
            </div>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-soft">
                  <th className="py-2 pr-4">Student</th>
                  <th className="py-2 pr-4">Certificate</th>
                  <th className="py-2 pr-4">Qualified</th>
                  <th className="py-2 pr-4">Coursework</th>
                  <th className="py-2 pr-4">Assessment</th>
                  <th className="py-2 pr-4">Royalty</th>
                </tr>
              </thead>
              <tbody>
                {monthRows.map((r) => (
                  <tr key={r.enrolment_id} className="border-b border-hairline last:border-0">
                    <td className="py-3 pr-4 font-medium">{r.student_name ?? "—"}</td>
                    <td className="py-3 pr-4 text-xs text-soft">{r.certificate_serial}</td>
                    <td className="py-3 pr-4 text-soft">
                      {r.qualifies_on ? new Date(r.qualifies_on).toLocaleDateString("en-GB") : "—"}
                    </td>
                    <td className="py-3 pr-4 tabular-nums text-soft">{r.percent_watched}%</td>
                    <td className="py-3 pr-4 tabular-nums text-soft">
                      {r.assessment_score != null ? `${r.assessment_score}%` : "—"}
                    </td>
                    <td className="py-3 pr-4 tabular-nums">AED {ROYALTY_AED}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}

      {!months.length && !error && <p className="card p-6 text-sm text-soft">No Qualifying Completions yet.</p>}

      {!!pending.length && (
        <div className="card overflow-x-auto p-6">
          <h2 className="text-xl">Issued, not yet qualifying</h2>
          <p className="mt-1 text-sm text-soft">
            Certificates still inside the 30-day clearance window, or held back by another condition.
          </p>
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-soft">
                <th className="py-2 pr-4">Student</th>
                <th className="py-2 pr-4">Issued</th>
                <th className="py-2 pr-4">Qualifies on</th>
                <th className="py-2 pr-4">Coursework</th>
                <th className="py-2 pr-4">Assessment</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((r) => (
                <tr key={r.enrolment_id} className="border-b border-hairline last:border-0">
                  <td className="py-3 pr-4 font-medium">{r.student_name ?? "—"}</td>
                  <td className="py-3 pr-4 text-soft">
                    {r.certificate_issued_at ? new Date(r.certificate_issued_at).toLocaleDateString("en-GB") : "—"}
                  </td>
                  <td className="py-3 pr-4 text-soft">
                    {r.qualifies_on ? new Date(r.qualifies_on).toLocaleDateString("en-GB") : "—"}
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-soft">{r.percent_watched}%</td>
                  <td className="py-3 pr-4 tabular-nums text-soft">
                    {r.assessment_score != null ? `${r.assessment_score}%` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
