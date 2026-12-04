import "server-only";
import { createClient } from "@/lib/supabase/server";
import { createZiinaPaymentIntent } from "@/lib/ziina";
import { createStripeCheckout, isStripeCheckout, stripeEnabled } from "@/lib/stripe";
import { isZiinaCheckout } from "@/lib/form-security";

// The payment step shared by the two IBT checkouts (pay in full, and the
// deposit). Stripe Checkout when STRIPE_SECRET_KEY is set; otherwise Ziina, as
// before. Either way the student comes back to the same thank-you page
// (/ibt-training/<path>/success?rid=…), which confirms the payment with the
// provider before showing anything or firing a conversion.

export type IbtPlan = "full" | "deposit";

const PATHS: Record<IbtPlan, string> = { full: "/ibt-training/cohort-1", deposit: "/ibt-training/pathway" };

export async function startIbtCheckout(input: {
  registrationId: string;
  plan: IbtPlan;
  amountAed: number;
  productName: string;
  email?: string;
  origin: string;
}): Promise<{ url: string } | { error: string }> {
  const failed = { error: "Couldn't reach the payment provider — please try again shortly." };
  const base = `${input.origin}${PATHS[input.plan]}`;
  const supabase = await createClient();

  if (stripeEnabled()) {
    let session;
    try {
      session = await createStripeCheckout({
        registrationId: input.registrationId,
        plan: input.plan,
        amountAed: input.amountAed,
        productName: input.productName,
        customerEmail: input.email || undefined,
        // {CHECKOUT_SESSION_ID} is filled in by Stripe on the way back.
        successUrl: `${base}/success?rid=${input.registrationId}&session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${base}?cancelled=1`,
      });
    } catch {
      return failed;
    }
    await supabase.rpc("attach_ibt_registration_stripe", {
      p_registration_id: input.registrationId,
      p_session_id: session.id,
    });
    // Only ever send the student to Stripe's own checkout.
    return isStripeCheckout(session.url) ? { url: session.url } : failed;
  }

  let paymentIntent;
  try {
    paymentIntent = await createZiinaPaymentIntent({
      amountAed: input.amountAed,
      message: input.productName,
      successUrl: `${base}/success?rid=${input.registrationId}`,
      cancelUrl: `${base}?cancelled=1`,
      failureUrl: `${base}?failed=1`,
      operationId: input.registrationId,
    });
  } catch {
    return failed;
  }
  await supabase.rpc("attach_ibt_registration_intent", {
    p_registration_id: input.registrationId,
    p_payment_intent_id: paymentIntent.id,
    p_status: paymentIntent.status,
  });
  // Only ever send the student to Ziina's own checkout.
  return isZiinaCheckout(paymentIntent.redirect_url) ? { url: paymentIntent.redirect_url } : failed;
}
