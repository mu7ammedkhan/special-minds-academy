import "server-only";
import crypto from "node:crypto";

// Stripe Checkout for IBT, over Stripe's REST API (no SDK: three calls don't
// justify a dependency). Server-only — the secret key can move money.
//
// The checkout is Stripe's hosted page: the card never touches this site, so
// there's nothing here in PCI scope. The flow mirrors the Ziina one:
//   1. the enrol action creates a Checkout Session and sends the student to it;
//   2. Stripe sends them back to /ibt-training/<plan>/success?rid=…&session_id=…,
//      which re-reads the session from Stripe before confirming anything;
//   3. Stripe also calls /api/stripe/webhook, so a payment is recorded even if
//      the student closes the tab. Either path is idempotent.

const API = "https://api.stripe.com/v1";

/** Stripe is the checkout when its secret key is set (PAYMENT_PROVIDER=ziina forces Ziina). */
export function stripeEnabled() {
  return !!process.env.STRIPE_SECRET_KEY && process.env.PAYMENT_PROVIDER !== "ziina";
}

/** The checkout's name, for wording students see ("Secure checkout by Stripe"). */
export function checkoutProvider(): "Stripe" | "Ziina" {
  return stripeEnabled() ? "Stripe" : "Ziina";
}

export type StripeCheckoutSession = {
  id: string;
  url: string | null;
  status: "open" | "complete" | "expired" | null;
  payment_status: "paid" | "unpaid" | "no_payment_required";
  client_reference_id: string | null;
  payment_intent: string | null;
  amount_total: number | null;
  currency: string | null;
  metadata: Record<string, string> | null;
};

function key() {
  const k = process.env.STRIPE_SECRET_KEY;
  if (!k) throw new Error("STRIPE_SECRET_KEY is not configured.");
  return k;
}

async function stripe<T>(path: string, init: { method?: string; form?: Record<string, string>; idempotencyKey?: string } = {}): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    method: init.method ?? (init.form ? "POST" : "GET"),
    headers: {
      Authorization: `Bearer ${key()}`,
      ...(init.form ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
      ...(init.idempotencyKey ? { "Idempotency-Key": init.idempotencyKey } : {}),
      "Stripe-Version": "2024-06-20",
    },
    body: init.form ? new URLSearchParams(init.form).toString() : undefined,
    cache: "no-store",
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Stripe ${path} failed (${res.status}): ${body.slice(0, 300)}`);
  }
  return res.json() as Promise<T>;
}

export type CreateCheckoutInput = {
  registrationId: string;
  amountAed: number;
  productName: string;
  description?: string;
  customerEmail?: string;
  successUrl: string;
  cancelUrl: string;
  plan: "full" | "deposit";
};

/** A hosted Checkout Session for one IBT registration. */
export async function createStripeCheckout(input: CreateCheckoutInput): Promise<StripeCheckoutSession> {
  const form: Record<string, string> = {
    mode: "payment",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "aed",
    "line_items[0][price_data][unit_amount]": String(Math.round(input.amountAed * 100)), // fils
    "line_items[0][price_data][product_data][name]": input.productName,
    client_reference_id: input.registrationId,
    "metadata[registration_id]": input.registrationId,
    "metadata[plan]": input.plan,
    "payment_intent_data[metadata][registration_id]": input.registrationId,
    "payment_intent_data[metadata][plan]": input.plan,
    success_url: input.successUrl,
    cancel_url: input.cancelUrl,
    // A session left open is closed after an hour, so an abandoned checkout
    // doesn't sit around as a payable link.
    expires_at: String(Math.floor(Date.now() / 1000) + 60 * 60),
  };
  if (input.description) form["line_items[0][price_data][product_data][description]"] = input.description;
  if (input.customerEmail) form.customer_email = input.customerEmail;
  // One session per registration, even if the action is retried.
  return stripe<StripeCheckoutSession>("/checkout/sessions", { form, idempotencyKey: `ibt-${input.registrationId}` });
}

export async function getStripeCheckout(sessionId: string): Promise<StripeCheckoutSession> {
  return stripe<StripeCheckoutSession>(`/checkout/sessions/${encodeURIComponent(sessionId)}`);
}

/** Only follow a checkout link that really is Stripe's. */
export function isStripeCheckout(url: string | null | undefined): url is string {
  try {
    const u = new URL(url ?? "");
    return u.protocol === "https:" && u.hostname === "checkout.stripe.com";
  } catch {
    return false;
  }
}

/** A Checkout Session id as Stripe issues them; anything else is never looked up. */
export const isStripeSessionId = (v: string | undefined): v is string => !!v && /^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(v);

/**
 * Verifies a webhook's Stripe-Signature header: an HMAC-SHA256 of
 * "<timestamp>.<raw body>" with the endpoint's signing secret, within five
 * minutes of now (replay protection). Compared in constant time.
 */
export function verifyStripeSignature(rawBody: string, header: string | null, secret: string | undefined, toleranceSec = 300): boolean {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(
    header.split(",").map((kv) => {
      const i = kv.indexOf("=");
      return [kv.slice(0, i).trim(), kv.slice(i + 1).trim()];
    })
  );
  const t = Number(parts.t);
  if (!Number.isFinite(t) || Math.abs(Date.now() / 1000 - t) > toleranceSec) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${parts.t}.${rawBody}`, "utf8").digest();
  // A header may carry several v1 signatures (during secret rotation).
  return header
    .split(",")
    .filter((kv) => kv.trim().startsWith("v1="))
    .some((kv) => {
      const sig = Buffer.from(kv.trim().slice(3), "hex");
      return sig.length === expected.length && crypto.timingSafeEqual(sig, expected);
    });
}
