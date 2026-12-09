import "server-only";
import { createClient } from "@/lib/supabase/server";
import { getZiinaPaymentIntent } from "@/lib/ziina";
import { getStripeCheckout, isStripeSessionId } from "@/lib/stripe";
import { isUuid } from "@/lib/form-security";

// On specialminds.ae, Ziina's webhook marked a registration paid. That webhook
// also handles every other UAE payment type and Ziina allows only one webhook
// URL, so it stays there. The Academy records IBT payments itself instead: the
// thank-you page asks Ziina for the real status, and a completed payment is
// written through complete_ibt_registration_payment — the same function the
// webhook called, guarded by the same kind of shared secret (app_secrets key
// 'ziina_webhook_secret' in the Academy database, IBT_PAYMENT_SECRET here).
// Stripe payments are recorded the same way (complete_ibt_registration_stripe),
// from the thank-you page and from Stripe's webhook (app/api/stripe/webhook).
// Staff can run the same check over every pending registration
// (reconcilePendingIbtPayments) for anyone who paid but never came back.

async function recordStripePaid(sessionId: string, paymentIntentId: string | null) {
  const secret = process.env.IBT_PAYMENT_SECRET;
  if (!secret) return;
  try {
    await (await createClient()).rpc("complete_ibt_registration_stripe", {
      p_session_id: sessionId,
      p_payment_intent_id: paymentIntentId ?? "",
      p_secret: secret,
    });
  } catch {
    // Already recorded or not linked yet: the webhook and staff reconcile cover it.
  }
}

/**
 * Stripe's answer for a Checkout Session, in Ziina's vocabulary so the pages
 * stay provider-agnostic: "completed" only when the session is paid AND belongs
 * to this registration (client_reference_id), so a session id can't be swapped
 * in from someone else's payment.
 */
async function stripeStatus(registrationId: string, sessionId: string): Promise<string | null> {
  const s = await getStripeCheckout(sessionId);
  if (s.client_reference_id !== registrationId) return null;
  if (s.payment_status === "paid") {
    await recordStripePaid(s.id, s.payment_intent);
    return "completed";
  }
  return s.status === "expired" ? "canceled" : "pending";
}

async function recordStatus(paymentIntentId: string, status: string) {
  const secret = process.env.IBT_PAYMENT_SECRET;
  if (!secret || status !== "completed") return;
  try {
    await (await createClient()).rpc("complete_ibt_registration_payment", {
      p_payment_intent_id: paymentIntentId,
      p_status: status,
      p_secret: secret,
    });
  } catch {
    // Already recorded, or the row is missing: the page still shows Ziina's
    // answer, and the staff reconcile picks up anything left behind.
  }
}

/**
 * Ziina's status for an IBT registration, or null if there's nothing to check.
 *
 * Never trust the redirect alone: the payment is confirmed server-side before a
 * confirmation shows or a conversion fires, and a completed one is recorded.
 */
export async function getIbtPaymentStatus(registrationId: string | undefined, stripeSessionId?: string) {
  // Anything that isn't a registration id never reaches the database.
  if (!isUuid(registrationId)) return null;
  try {
    if (stripeSessionId !== undefined) {
      return isStripeSessionId(stripeSessionId) ? await stripeStatus(registrationId, stripeSessionId) : null;
    }
    const { data: paymentIntentId } = await (await createClient()).rpc("get_ibt_payment_intent_id", {
      p_registration_id: registrationId,
    });
    if (!paymentIntentId) return null;
    const paymentIntent = await getZiinaPaymentIntent(paymentIntentId);
    await recordStatus(paymentIntentId, paymentIntent.status);
    return paymentIntent.status;
  } catch {
    return null;
  }
}

/**
 * Checks every registration still marked Pending that has a Ziina payment
 * intent, and records the ones Ziina says are complete. For staff: catches a
 * student who paid and closed the tab before reaching the thank-you page.
 */
export async function reconcilePendingIbtPayments(): Promise<{ checked: number; completed: number; failed: number }> {
  const db = await createClient();
  const { data: pending } = await db
    .from("ibt_registrations")
    .select("id, ziina_payment_intent_id, stripe_session_id")
    .eq("status", "Pending")
    .or("ziina_payment_intent_id.not.is.null,stripe_session_id.not.is.null")
    .limit(200);
  let completed = 0;
  let failed = 0;
  for (const row of pending ?? []) {
    try {
      if (row.stripe_session_id) {
        if ((await stripeStatus(row.id, row.stripe_session_id)) === "completed") completed++;
      } else if (row.ziina_payment_intent_id) {
        const intent = await getZiinaPaymentIntent(row.ziina_payment_intent_id);
        if (intent.status === "completed") {
          await recordStatus(row.ziina_payment_intent_id, intent.status);
          completed++;
        }
      }
    } catch {
      failed++;
    }
  }
  return { checked: pending?.length ?? 0, completed, failed };
}
