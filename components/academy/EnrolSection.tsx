"use client";
import { Suspense, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useSearchParams } from "next/navigation";
import { sendGAEvent } from "@next/third-parties/google";
import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { enrolInFull, type EnrolState } from "@/app/actions";
import { IBT_PLANS } from "@/lib/academy";
import { IBT_COHORT_1 } from "@/lib/ibt";
import { stashContact } from "@/lib/enhanced-conversions";
import { Honeypot } from "@/components/Honeypot";
import { reportIbtWhatsAppPayment } from "@/components/academy/AcademyWhatsApp";
import { SITE } from "@/lib/site";

type Provider = "Stripe" | "Ziina";

const field =
  "w-full min-w-0 rounded-xl border border-field bg-surface px-4 py-3 text-ink outline-none transition focus:border-amethyst focus:ring-2 focus:ring-amethyst/20";

// The tracking is the specialminds.ae form's, unchanged
// (app/ibt-training/cohort-1/RegisterForm.tsx): the same GA flow name and the
// same enhanced-conversion stash across the checkout redirect. (The AED 99
// deposit form, and its begin-checkout Ads action, closed in December 2026.)
function stash(form: HTMLFormElement) {
  stashContact({
    email: (form.elements.namedItem("email") as HTMLInputElement | null)?.value,
    phone: (form.elements.namedItem("phone") as HTMLInputElement | null)?.value,
  });
}

function Fields() {
  return (
    <>
      <Honeypot />
      <label className="grid min-w-0 gap-1.5 text-sm font-medium text-ink">
        Full name
        <input name="name" required maxLength={120} autoComplete="name" className={field} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid min-w-0 gap-1.5 text-sm font-medium text-ink">
          Email
          <input name="email" type="email" required maxLength={160} autoComplete="email" className={field} />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium text-ink">
          Phone / WhatsApp
          <input name="phone" type="tel" maxLength={32} autoComplete="tel" className={field} />
        </label>
      </div>
      <label className="grid min-w-0 gap-1.5 text-sm font-medium text-ink">
        Emirate
        <input name="emirate" maxLength={60} className={field} />
      </label>
      <p className="-mt-1 text-xs text-soft">Use the email you&apos;ll sign in with — it&apos;s how your payment unlocks the course.</p>
    </>
  );
}

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-dark w-full justify-center py-4" disabled={pending}>
      {pending ? "Redirecting to payment…" : label}
    </button>
  );
}

const PRICE_LABEL = `AED ${IBT_COHORT_1.coursePriceAed.toLocaleString("en-US")}`;

/** The chat message, with whatever the visitor has already typed into the form. */
function whatsAppPaymentHref(form: HTMLFormElement | null) {
  const value = (name: string) =>
    ((form?.elements.namedItem(name) as HTMLInputElement | null)?.value ?? "").trim();
  const lines = [
    `Hi Special Minds Academy! I'd like to enrol in IBT Training (${PRICE_LABEL}) and pay by bank transfer or a payment link.`,
    ...(
      [
        ["Name", value("name")],
        ["Email", value("email")],
        ["Phone", value("phone")],
        ["Emirate", value("emirate")],
      ] as const
    )
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`),
  ];
  return `${SITE.contact.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * For people who'd rather not pay by card: the team sends bank details or a
 * payment link in the chat, and staff grant access (Staff → IBT → Grant access)
 * once the money arrives. The href is a plain link so it works without
 * JavaScript; on click it picks up whatever has been typed into the form.
 */
function WhatsAppPay() {
  return (
    <div className="grid gap-2">
      <div className="flex items-center gap-3 text-xs text-soft" aria-hidden="true">
        <span className="h-px flex-1 bg-hairline" />
        or
        <span className="h-px flex-1 bg-hairline" />
      </div>
      <a
        href={whatsAppPaymentHref(null)}
        target="_blank"
        rel="noopener"
        className="btn btn-ghost w-full justify-center py-3 text-ink"
        onClick={(e) => {
          e.currentTarget.href = whatsAppPaymentHref(e.currentTarget.closest("form"));
          reportIbtWhatsAppPayment();
        }}
      >
        <MessageCircle size={17} aria-hidden="true" /> Pay via WhatsApp instead
      </a>
      <p className="text-center text-xs text-soft">
        Bank transfer or a payment link. Your course opens once we&apos;ve confirmed the payment.
      </p>
    </div>
  );
}

function Result({ state, amount, provider }: { state: EnrolState; amount: number; provider: Provider }) {
  if (state.error) return <p className="text-sm text-danger" role="alert">{state.error}</p>;
  if (state.preview)
    return (
      <p className="rounded-xl bg-apricot/20 p-3 text-sm text-ink" role="status">
        Preview site: on the live academy this opens {provider}&apos;s secure checkout for AED {amount}. Nothing was saved or charged.
      </p>
    );
  return null;
}

function FullForm({ provider }: { provider: Provider }) {
  const [state, action] = useActionState<EnrolState, FormData>(enrolInFull, {});
  return (
    <form
      action={action}
      className="relative grid gap-4"
      onSubmit={(e) => {
        sendGAEvent("event", "begin_checkout", { flow: "ibt_cohort1", value: IBT_COHORT_1.coursePriceAed, currency: "AED" });
        stash(e.currentTarget);
      }}
    >
      <Fields />
      <Result state={state} amount={IBT_COHORT_1.coursePriceAed} provider={provider} />
      <Submit label={`Enrol — pay ${PRICE_LABEL}`} />
      <WhatsAppPay />
    </form>
  );
}

function Enrol({ notice, provider }: { notice: "cancelled" | "failed" | null; provider: Provider }) {
  const plan = IBT_PLANS.full;
  // data-no-reveal: a form shouldn't slide in under the cursor (ScrollReveal's
  // own rule). It also keeps ScrollReveal from tagging these columns before
  // React hydrates this Suspense boundary, which was a hydration mismatch.
  return (
    <div data-no-reveal className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
      <div>
        <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-amethyst bg-surface p-5 shadow-lift">
          <span className="flex items-center gap-4">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-amethyst bg-amethyst text-white" aria-hidden="true">
              <Check size={14} strokeWidth={3} />
            </span>
            <span>
              <span className="block font-semibold text-ink">{plan.label}</span>
              <span className="block text-sm text-soft">One payment, start straight away</span>
            </span>
          </span>
          <span className="shrink-0 font-display text-2xl text-ink">{plan.price}</span>
        </div>
        <div className="mt-6 rounded-2xl border border-hairline bg-surface p-6">
          <p className="text-sm leading-relaxed text-soft">{plan.note}</p>
          <ul className="mt-4 space-y-2.5">
            {plan.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 text-sm text-ink">
                <Check size={16} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 flex items-center gap-2 text-xs text-soft">
          <ShieldCheck size={15} className="text-bronze" aria-hidden="true" /> Secure checkout by {provider}. We never see your card details.
        </p>
      </div>

      <div className="rounded-[1.4rem] border border-hairline bg-surface p-6 shadow-lift md:p-8">
        {notice && (
          <p className="mb-5 rounded-xl bg-apricot/20 p-3 text-sm text-ink" role="status">
            {notice === "cancelled"
              ? "Your payment was cancelled — no charge was made. You can try again whenever you're ready."
              : "That payment didn't go through — please try again, or message us on WhatsApp and we'll help directly."}
          </p>
        )}
        <p className="font-display text-2xl text-ink">Enrol in IBT Training</p>
        <p className="mb-6 mt-1 text-sm text-soft">Two minutes, then {provider}&apos;s secure checkout.</p>
        <FullForm provider={provider} />
      </div>
    </div>
  );
}

function EnrolFromUrl({ provider }: { provider: Provider }) {
  const params = useSearchParams();
  const notice = params.get("cancelled") ? "cancelled" : params.get("failed") ? "failed" : null;
  // Keyed, so the notice shows even though the page itself doesn't remount.
  return <Enrol key={notice ?? "none"} notice={notice} provider={provider} />;
}

/**
 * The cancelled/failed notice (from the checkout's return links) is read on the
 * client, inside Suspense, so the course page itself stays static. The fallback
 * is the same form without the notice, so the page works before — and without —
 * JavaScript.
 */
/** provider: the checkout that's live (checkoutProvider() in lib/stripe.ts, read on the server). */
export function EnrolSection({ provider }: { provider: Provider }) {
  return (
    <Suspense fallback={<Enrol notice={null} provider={provider} />}>
      <EnrolFromUrl provider={provider} />
    </Suspense>
  );
}
