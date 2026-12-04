import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { verifyStripeSignature, type StripeCheckoutSession } from "@/lib/stripe";

// Stripe's webhook for IBT payments: set up in the Stripe dashboard
// (Developers → Webhooks) pointing at https://specialminds.academy/api/stripe/webhook
// with the events checkout.session.completed and
// checkout.session.async_payment_succeeded. Its signing secret is
// STRIPE_WEBHOOK_SECRET.
//
// Records a paid session even when the student never returns to the thank-you
// page. Unsigned or stale requests are refused before anything is read.
export const dynamic = "force-dynamic";

const HANDLED = new Set(["checkout.session.completed", "checkout.session.async_payment_succeeded"]);

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 512 * 1024) return NextResponse.json({ error: "too large" }, { status: 413 });
  if (!verifyStripeSignature(raw, request.headers.get("stripe-signature"), process.env.STRIPE_WEBHOOK_SECRET)) {
    return NextResponse.json({ error: "invalid signature" }, { status: 400 });
  }

  let event: { type?: string; data?: { object?: StripeCheckoutSession } };
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "bad payload" }, { status: 400 });
  }

  const session = event.data?.object;
  // Not an IBT checkout (or not an event we act on): acknowledge so Stripe
  // doesn't retry it forever.
  if (!event.type || !HANDLED.has(event.type) || !session?.metadata?.registration_id) {
    return NextResponse.json({ received: true, ignored: true });
  }
  if (session.payment_status !== "paid") return NextResponse.json({ received: true, pending: true });

  const secret = process.env.IBT_PAYMENT_SECRET;
  if (!secret) return NextResponse.json({ error: "not configured" }, { status: 500 });

  const { error } = await (await createClient()).rpc("complete_ibt_registration_stripe", {
    p_session_id: session.id,
    p_payment_intent_id: session.payment_intent ?? "",
    p_secret: secret,
  });
  // A failure returns 500 so Stripe retries (it does, for up to three days).
  if (error) return NextResponse.json({ error: "could not record" }, { status: 500 });
  return NextResponse.json({ received: true });
}
