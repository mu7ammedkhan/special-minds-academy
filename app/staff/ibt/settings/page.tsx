import Link from "next/link";
import { ArrowLeft, Clapperboard, Info, ShieldCheck, Trash2 } from "lucide-react";
import { streamConfigStatus, streamSelfTest } from "@/lib/cloudflare-stream";
import { getCurrentAppUser, isMasterAdmin } from "@/lib/auth";
import { getCohortConfig, ibtDb } from "@/lib/ibt-portal.server";
import { DEFAULT_COHORT, MIN_FINAL_QUESTIONS, ROYALTY_AED, VIDEO_BUCKET } from "@/lib/ibt-portal";
import { ActionForm } from "@/components/staff/ActionForm";
import { DeleteButton } from "@/components/staff/DeleteButton";
import { DirectUpload } from "@/components/staff/DirectUpload";
import {
  grantPartnerAccess,
  purgeDemoContent,
  revokePartnerAccess,
  updateCohortConfig,
} from "../actions";

export const metadata = { title: "IBT Settings", robots: { index: false } };

const inputClass = "rounded-md border border-hairline px-3 py-2 text-sm";

type PartnerRow = {
  app_user_id: string;
  email: string | null;
  full_name: string | null;
  display_name: string | null;
  cohort: string | null;
  created_at: string;
};

export default async function IbtSettingsPage() {
  const appUser = await getCurrentAppUser();
  const canDelete = isMasterAdmin(appUser?.role);

  const [config, { data: partners }] = await Promise.all([
    getCohortConfig(),
    (await ibtDb()).rpc("ibt_partner_list"),
  ]);

  // Signed like the certificate page does, so staff can see what will print.
  const signaturePaths = [config?.partner_signature_path, config?.director_signature_path].filter(
    (p): p is string => !!p
  );
  const { data: signedSignatures } = signaturePaths.length
    ? await (await ibtDb()).storage.from(VIDEO_BUCKET).createSignedUrls(signaturePaths, 60 * 30)
    : { data: [] };

  const stream = streamConfigStatus();

  // Test against a real lesson video where one exists — that's the only way to
  // prove the customer code and signing key agree with each other.
  const { data: sampleLesson } = await (await ibtDb())
    .from("ibt_lessons")
    .select("video_ref")
    .eq("video_provider", "stream")
    .not("video_ref", "is", null)
    .limit(1)
    .maybeSingle();
  const sampleUid = (sampleLesson as { video_ref: string | null } | null)?.video_ref ?? undefined;
  const streamChecks = await streamSelfTest(sampleUid);

  const partnerRows = (partners as PartnerRow[] | null) ?? [];

  return (
    <div className="grid gap-8">
      <div>
        <Link href="/staff/ibt" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Students &amp; progress
        </Link>
        <p className="eyebrow mt-4">IBT Training</p>
        <h1 className="mt-2 text-3xl">Settings</h1>
        <p className="prose-measure mt-3 text-soft">
          Pass marks, certificate identity and partner access for {DEFAULT_COHORT}.
        </p>
      </div>

      <p className="card flex items-start gap-2 p-4 text-sm text-soft">
        <Info size={16} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
        <span>
          <strong>The pass mark is the partner&apos;s to set</strong> under Clause 4.1, and it must be compliant with the
          IBAO Requirements. The default below is a placeholder until they confirm it in writing — the mark in force is
          frozen onto each sitting, so changing it later never re-marks a past attempt.
        </span>
      </p>

      <div className="card p-6">
        <h2 className="text-lg">Assessment</h2>
        <ActionForm action={updateCohortConfig} submitLabel="Save settings" className="mt-4">
          <input type="hidden" name="cohort" value={DEFAULT_COHORT} />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">
              Final assessment pass mark (%)
              <input
                name="final_pass_mark"
                type="number"
                min={0}
                max={100}
                step="0.5"
                defaultValue={config?.final_pass_mark ?? 80}
                className={inputClass}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Module quiz pass mark (%)
              <input
                name="quiz_pass_mark"
                type="number"
                min={0}
                max={100}
                step="0.5"
                defaultValue={config?.quiz_pass_mark ?? 80}
                className={inputClass}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Questions served per final sitting
              <input
                name="final_question_count"
                type="number"
                min={1}
                defaultValue={config?.final_question_count ?? MIN_FINAL_QUESTIONS}
                className={inputClass}
              />
              <span className="text-xs text-soft">Schedule 1 asks for at least {MIN_FINAL_QUESTIONS}.</span>
            </label>
            <label className="grid gap-1 text-sm">
              Certificate hours
              <input
                name="certificate_hours"
                type="number"
                min={1}
                step="0.5"
                defaultValue={config?.certificate_hours ?? 40}
                className={inputClass}
              />
            </label>
          </div>

          <h3 className="mt-6 text-sm font-semibold">Certificate identity</h3>
          <p className="mt-1 text-xs text-soft">
            No royalty arises on a certificate that doesn&apos;t bear the partner&apos;s name and signature (Schedule
            2(d)). These appear on every certificate and on the public verification page.
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">
              Partner name
              <input name="partner_name" defaultValue={config?.partner_name ?? ""} className={inputClass} />
            </label>
            <label className="grid gap-1 text-sm">
              Partner credential
              <input
                name="partner_credential"
                defaultValue={config?.partner_credential ?? ""}
                placeholder="IBA"
                className={inputClass}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Partner IBAO registration number
              <input name="partner_ibao_number" defaultValue={config?.partner_ibao_number ?? ""} className={inputClass} />
            </label>
            <label className="grid gap-1 text-sm">
              Programme director name
              <input name="director_name" defaultValue={config?.director_name ?? ""} className={inputClass} />
            </label>
          </div>
        </ActionForm>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {(["partner", "director"] as const).map((which) => {
          const path = which === "partner" ? config?.partner_signature_path : config?.director_signature_path;
          const preview = path ? signedSignatures?.find((s) => s.path === path)?.signedUrl : null;
          const name = which === "partner" ? config?.partner_name : config?.director_name;
          return (
            <div key={which} className="card p-6">
              <h2 className="text-lg">{which === "partner" ? "Instructor signature" : "Director signature"}</h2>
              {name && <p className="mt-1 text-sm">{name}</p>}
              <p className="mt-1 text-xs text-soft">
                {path ? "On file. Uploading replaces it." : "Not uploaded yet. Certificates show a placeholder until it is."}
              </p>
              {preview && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview}
                  alt={`Current ${which === "partner" ? "instructor" : "director"} signature`}
                  className="mt-3 h-14 max-w-full rounded-md border border-hairline bg-white object-contain p-1"
                />
              )}
              <div className="mt-3">
                <DirectUpload
                  kind="signature"
                  which={which}
                  accept="image/png,image/jpeg,image/webp"
                  label="Choose an image"
                  hint="PNG with a transparent background works best. Under 2 MB."
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-2">
          <Clapperboard size={18} className={stream.canUpload && stream.canSign ? "text-bronze" : "text-danger"} aria-hidden="true" />
          <h2 className="text-lg">Video hosting</h2>
        </div>
        <p className="mt-1 max-w-measure text-sm text-soft">
          Course video is hosted on Cloudflare Stream. Uploading needs the account and API token; playing needs the
          signing key as well, because every lesson is served through a short-lived signed URL rather than a public one.
        </p>
        <ul className="mt-4 grid gap-1.5 text-sm">
          {[
            ["CLOUDFLARE_ACCOUNT_ID", stream.accountId],
            ["CLOUDFLARE_STREAM_API_TOKEN", stream.apiToken],
            ["CLOUDFLARE_STREAM_KEY_ID", stream.signingKeyId],
            ["CLOUDFLARE_STREAM_PRIVATE_KEY", stream.privateKey],
            ["CLOUDFLARE_STREAM_CUSTOMER_CODE", stream.customerCode],
          ].map(([name, present]) => (
            <li key={String(name)} className="flex items-center gap-2">
              <span className={present ? "text-bronze" : "text-danger"}>{present ? "✓" : "✗"}</span>
              <code className="text-xs">{String(name)}</code>
              <span className="text-xs text-soft">{present ? "set" : "missing"}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm">
          {stream.canUpload && stream.canSign ? (
            <span className="font-semibold text-bronze">All five variables are set.</span>
          ) : stream.canUpload ? (
            <span className="font-semibold text-danger">
              You can upload, but students can&apos;t play anything until the signing key is set.
            </span>
          ) : (
            <span className="font-semibold text-danger">
              Not configured — the curriculum page will say so rather than failing mid-upload.
            </span>
          )}
        </p>

        {/* A presence check can't tell you a value is *wrong* — a truncated key,
            a customer code pasted as a hostname, and a missing variable all
            produce the same "video isn't available". This calls Cloudflare and
            reports which link actually breaks. */}
        <div className="mt-5 border-t border-hairline pt-4">
          <h3 className="text-sm font-semibold">Live connection test</h3>
          <p className="mt-1 text-xs text-soft">
            Run against Cloudflare just now{sampleUid ? ", using a real lesson video" : ""}. This is what to check when
            video plays locally but not in production.
          </p>
          <ul className="mt-3 grid gap-2">
            {streamChecks.map((c) => (
              <li key={c.step} className="flex items-start gap-2 text-sm">
                <span className={`mt-0.5 shrink-0 font-semibold ${c.ok ? "text-bronze" : "text-danger"}`}>
                  {c.ok ? "✓" : "✗"}
                </span>
                <span>
                  <span className="font-medium">{c.step}</span>
                  <span className="block text-xs text-soft">{c.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-2 text-xs text-soft">
          Values go in <code>.env.local</code> (restart after changing) and in your host&apos;s environment settings for
          production. Setup steps are in <code>.env.example</code> and docs/IBT_PORTAL.md.
        </p>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} className="text-bronze" aria-hidden="true" />
          <h2 className="text-lg">Instructor access</h2>
        </div>
        <p className="mt-1 max-w-measure text-sm text-soft">
          The instructor gets her own dashboard at <code>/partner</code>: how the cohort is progressing, the student
          question queue, how her assessment questions are performing, which lessons people drop out of, and the Clause 7
          royalty statement. She sees student <strong>names and progress only</strong> — no contact details, no fees, and
          nothing about the rest of the business.
        </p>
        <p className="mt-2 max-w-measure text-sm text-soft">
          Invite by email. If she already has an account, access goes live immediately. If she doesn&apos;t, she&apos;s
          allow-listed — send her to <code>/register</code> and her instructor account is created on signup, with no
          practitioner or client record attached.
        </p>
        <ActionForm action={grantPartnerAccess} submitLabel="Invite instructor" className="mt-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <input name="email" type="email" required placeholder="Instructor's email" className={inputClass} />
            <input name="display_name" placeholder="Display name (optional)" className={inputClass} />
            <input name="cohort" placeholder="Limit to cohort (blank = all)" className={inputClass} />
          </div>
        </ActionForm>

        {!!partnerRows.length && (
          <table className="mt-6 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-soft">
                <th className="py-2 pr-4">Account</th>
                <th className="py-2 pr-4">Scope</th>
                <th className="py-2 pr-4">Granted</th>
                {canDelete && <th className="py-2 pr-4"></th>}
              </tr>
            </thead>
            <tbody>
              {partnerRows.map((p) => (
                <tr key={p.app_user_id} className="border-b border-hairline last:border-0">
                  <td className="py-3 pr-4">
                    <span className="font-medium">{p.display_name ?? p.full_name ?? "Partner"}</span>
                    <span className="block text-xs text-soft">{p.email}</span>
                  </td>
                  <td className="py-3 pr-4 text-soft">{p.cohort ?? "All cohorts"}</td>
                  <td className="py-3 pr-4 text-soft">
                    {new Date(p.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                  {canDelete && (
                    <td className="py-3 pr-4">
                      <DeleteButton
                        action={revokePartnerAccess}
                        hidden={{ app_user_id: p.app_user_id }}
                        confirmMessage={`Revoke partner access for ${p.email}? Their portal account stays, they just lose the statement view.`}
                        label={`Revoke access for ${p.email}`}
                      />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!partnerRows.length && <p className="mt-4 text-sm text-soft">No partner accounts yet.</p>}
      </div>

      <p className="text-xs text-soft">
        Royalty is fixed at AED {ROYALTY_AED} per Qualifying Completion and can only be varied by written agreement
        signed by both parties (Clause 7), so it isn&apos;t editable here.
      </p>

      {canDelete && (
        <div className="card border-danger/30 p-6">
          <div className="flex items-center gap-2">
            <Trash2 size={18} className="text-danger" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-danger">Remove demo content</h2>
          </div>
          <p className="mt-2 max-w-measure text-sm text-soft">
            Deletes the seeded walkthrough content — modules titled &quot;Demo —&quot;, questions prefixed
            &quot;DEMO —&quot;, and any enrolment marked as a demo in its notes, along with all recorded progress on those
            lessons. Real students and real content are matched by none of those, so they aren&apos;t touched.
          </p>
          <p className="mt-2 max-w-measure text-sm text-soft">
            Do this once the partner&apos;s real recordings and question bank are loaded. Demo rows left in the royalty
            ledger are worse than no demo at all.
          </p>
          <ActionForm
            action={purgeDemoContent}
            submitLabel="Remove all demo content"
            pendingLabel="Removing…"
            variant="ghost"
            confirm="This permanently deletes the demo modules, lessons, questions and enrolment, plus all progress recorded against them. Continue?"
            className="mt-4"
          >
            <label className="grid gap-1 text-sm">
              Type <code>REMOVE DEMO</code> to confirm
              <input name="confirm" placeholder="REMOVE DEMO" className={inputClass + " max-w-xs"} />
            </label>
          </ActionForm>
        </div>
      )}
    </div>
  );
}
