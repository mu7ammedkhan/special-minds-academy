import { getCurrentAppUser, isStaffRole } from "@/lib/auth";
import { ibtDb } from "@/lib/ibt-portal.server";
import { ROYALTY_AED, type IbtRoyaltyRow } from "@/lib/ibt-portal";

/**
 * The Clause 7 monthly statement as a CSV, for sending to the partner and for
 * reconciling against the invoice they raise.
 *
 * Every Schedule 2 condition is its own column rather than being collapsed into
 * a yes/no, so a query about why a particular student isn't on the statement is
 * answered from the file itself.
 */
function csvCell(value: unknown) {
  if (value === null || value === undefined) return "";
  const s = String(value);
  // Also guards against CSV injection: a leading =, +, - or @ is interpreted as
  // a formula by Excel and Sheets, and full_name is user-supplied.
  const needsPrefix = /^[=+\-@\t\r]/.test(s);
  const escaped = (needsPrefix ? `'${s}` : s).replace(/"/g, '""');
  return /[",\n\r]/.test(escaped) ? `"${escaped}"` : escaped;
}

export async function GET(request: Request) {
  const appUser = await getCurrentAppUser();
  if (!appUser || !isStaffRole(appUser.role) || appUser.suspended) {
    return new Response("Not authorised", { status: 403 });
  }

  const month = new URL(request.url).searchParams.get("month");

  const { data, error } = await (await ibtDb())
    .from("ibt_royalty_ledger")
    .select("*")
    .order("qualifies_on", { ascending: false, nullsFirst: false });

  if (error) return new Response(`Export failed: ${error.message}`, { status: 500 });

  let rows = (data as IbtRoyaltyRow[] | null) ?? [];
  if (month) rows = rows.filter((r) => r.qualifies_on?.slice(0, 7) === month);

  const header = [
    "student",
    "cohort",
    "certificate_serial",
    "certificate_issued_on",
    "qualifies_on",
    "statement_month",
    "net_fee_aed",
    "percent_video_watched",
    "fee_at_least_150",
    "video_at_least_90pc",
    "assessment_passed",
    "certificate_issued",
    "clear_30_days",
    "is_qualifying",
    "royalty_aed",
  ];

  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push(
      [
        r.full_name,
        r.cohort,
        r.certificate_serial,
        r.certificate_issued_at?.slice(0, 10),
        r.qualifies_on?.slice(0, 10),
        r.qualifies_on?.slice(0, 7),
        r.net_fee_aed,
        r.required_percent_watched,
        r.fee_ok,
        r.video_ok,
        r.assessment_ok,
        r.certificate_ok,
        r.clearance_ok,
        r.is_qualifying,
        r.is_qualifying ? ROYALTY_AED : 0,
      ]
        .map(csvCell)
        .join(",")
    );
  }

  const qualifying = rows.filter((r) => r.is_qualifying).length;
  lines.push("");
  lines.push(["TOTAL", "", "", "", "", month ?? "all", "", "", "", "", "", "", "", qualifying, qualifying * ROYALTY_AED].map(csvCell).join(","));

  const filename = `ibt-royalty-${month ?? "all"}.csv`;

  // Leading BOM so Excel reads it as UTF-8 and doesn't mangle non-ASCII names.
  return new Response("﻿" + lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
