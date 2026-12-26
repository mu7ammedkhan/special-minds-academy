import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getCurrentAppUser } from "@/lib/auth";
import { PrintButton } from "@/components/portal/PrintButton";
import { ACADEMY } from "@/lib/academy";
import { SITE } from "@/lib/site";
import { getCohortConfig, getEnrolment, ibtDb } from "@/lib/ibt-portal.server";
import { IBAO_TOPIC_AREAS, VIDEO_BUCKET } from "@/lib/ibt-portal";

export const metadata = { title: "Certificate", robots: { index: false } };

/**
 * The certificate itself.
 *
 * Rendered as a print-optimised page rather than a generated PDF file: the
 * student saves it with the browser's own "Save as PDF", which needs no new
 * dependency and produces a genuine PDF. If a stored, byte-identical PDF is ever
 * required (a bulk email, or an audit trail of the exact artifact), that needs a
 * real renderer — see docs/IBT_PORTAL.md.
 *
 * Schedule 2(d) and Clause 8: the Partner's name and signature must appear, or
 * no Royalty arises. Both come from ibt_cohort_config, so this page shows what
 * the Portal actually holds rather than anything typed in by hand.
 */
export default async function CertificatePage() {
  const appUser = await getCurrentAppUser();
  if (!appUser) redirect("/login");

  const enrolment = await getEnrolment(appUser.id);
  if (!enrolment?.certificate_issued_at || enrolment.certificate_revoked_at) {
    redirect("/portal/training");
  }

  const config = await getCohortConfig(enrolment.cohort);

  // Signatures live in the private bucket, so they need signing like the videos.
  const db = await ibtDb();
  const signaturePaths = [config?.partner_signature_path, config?.director_signature_path].filter(
    (p): p is string => !!p
  );
  const signed = signaturePaths.length
    ? (await db.storage.from(VIDEO_BUCKET).createSignedUrls(signaturePaths, 60 * 30)).data ?? []
    : [];
  const signatureUrl = (path: string | null) =>
    path ? signed.find((s) => s.path === path)?.signedUrl ?? null : null;

  const issued = new Date(enrolment.certificate_issued_at);
  const hours = config?.certificate_hours ?? 40;

  return (
    <>
      <section className="shell flex flex-wrap items-center justify-between gap-3 py-6 print:hidden">
        <Link href="/portal/training" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Back to the course
        </Link>
        <div className="flex flex-wrap gap-2">
          <Link href={`/verify/${enrolment.certificate_serial}`} className="btn btn-ghost text-ink">
            Public verification page
          </Link>
          <PrintButton />
        </div>
      </section>

      <section className="shell pb-16 print:p-0">
        <div className="mx-auto max-w-[900px] border-4 border-amethyst-deep bg-surface p-10 text-center print:border-2 md:p-16">
          <p className="eyebrow">{SITE.name}</p>
          <p className="mt-8 font-sans text-xs uppercase tracking-[0.22em] text-soft">Certificate of Completion</p>

          <p className="mt-8 text-sm text-soft">This certifies that</p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">{appUser.full_name ?? "Student"}</h1>

          <p className="prose-measure mx-auto mt-8 text-soft">
            has successfully completed the {hours}-hour International Behavior Therapist (IBT) coursework, covering all
            seven topic areas required by the International Behavior Analysis Organization, and has passed the final
            assessment.
          </p>

          <ul className="mx-auto mt-8 grid max-w-lg grid-cols-1 gap-x-6 gap-y-1 text-left text-xs text-soft sm:grid-cols-2">
            {IBAO_TOPIC_AREAS.map((t) => (
              <li key={t}>· {t}</li>
            ))}
          </ul>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <div className="flex h-14 items-end justify-center">
                {signatureUrl(config?.partner_signature_path ?? null) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={signatureUrl(config?.partner_signature_path ?? null)!}
                    alt=""
                    className="max-h-14 object-contain"
                  />
                ) : (
                  <span className="text-xs italic text-soft">Signature on file</span>
                )}
              </div>
              <div className="mt-1 border-t border-ink pt-2">
                <p className="text-sm font-semibold">{config?.partner_name ?? "Instructor"}</p>
                <p className="text-xs text-soft">
                  {/* Fallback is deliberately generic — a specific credential
                      here would print an unverified claim onto a real issued
                      certificate. Set partner_credential in /staff/ibt/settings. */}
                  {config?.partner_credential ?? "Registered Behaviour Analyst"}
                  {config?.partner_ibao_number ? ` · IBAO ${config.partner_ibao_number}` : ""}
                </p>
              </div>
            </div>
            <div>
              <div className="flex h-14 items-end justify-center">
                {signatureUrl(config?.director_signature_path ?? null) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={signatureUrl(config?.director_signature_path ?? null)!}
                    alt=""
                    className="max-h-14 object-contain"
                  />
                ) : (
                  <span className="text-xs italic text-soft">Signature on file</span>
                )}
              </div>
              <div className="mt-1 border-t border-ink pt-2">
                <p className="text-sm font-semibold">{config?.director_name ?? SITE.name}</p>
                <p className="text-xs text-soft">Program &amp; Education Director</p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5 text-xs text-soft">
            <span>
              Serial <strong className="text-ink">{enrolment.certificate_serial}</strong>
            </span>
            <span>
              Issued{" "}
              {issued.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </span>
            {/* The academy's own address, not SITE.url (specialminds.ae): serials
                are stored in the academy's database, so only its /verify page
                can find them. Derived rather than hardcoded, because this prints
                onto a certificate someone keeps for years. */}
            <span>Verify at {ACADEMY.url.replace(/^https?:\/\//, "")}/verify</span>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-measure text-center text-xs text-soft print:hidden">
          Use your browser&apos;s print dialog and choose &quot;Save as PDF&quot; to keep a copy. Anyone can confirm this
          certificate is genuine at the verification link above — useful to include on your CV.
        </p>
      </section>
    </>
  );
}
