"use server";
import { randomUUID } from "crypto";
import { redirect } from "next/navigation";
import { TOO_MANY, isBot, overLimit, readContact, returnOrigin } from "@/lib/form-security";
import { createClient } from "@/lib/supabase/server";
import { startIbtCheckout } from "@/lib/ibt-checkout.server";
import { stripeEnabled } from "@/lib/stripe";
import { syncIbtRegistrationInBackground } from "@/lib/bigin";
import { IBT_COHORT_1 } from "@/lib/ibt";
import { DEPOSIT_AED, BALANCE_AED } from "@/lib/ibt-pathway";

export type RegisterState = { error?: string };

export async function reserveSeat(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  // A bot that fills the hidden field gets a plain error and nothing is saved.
  if (isBot(formData)) return { error: "Something went wrong — please WhatsApp us instead." };
  const read = readContact(formData);
  if ("error" in read) return { error: read.error };
  const registration = {
    ...read.contact,
    cohort: IBT_COHORT_1.slug,
    amount_paid: DEPOSIT_AED,
    is_deposit: true,
    balance_due_aed: BALANCE_AED,
  };
  // The consent checkbox is `required` in the form, but that's a client-side
  // guarantee only — a non-refundable deposit warrants checking it server-side too.
  if (formData.get("terms_accepted") !== "on") {
    return { error: "Please confirm you've read and accept the deposit terms." };
  }
  // Each attempt writes a row and opens a payment session, so cap it.
  if (await overLimit("ibt-checkout", 5, 10 * 60_000)) return { error: TOO_MANY };

  // Generated up front (rather than read back after insert) because anon
  // only has an INSERT policy on this table, not SELECT — see
  // supabase/migrations/0015_ibt_training_registrations.sql.
  const registrationId = randomUUID();

  const supabase = await createClient();
  const { error: insertError } = await supabase
    .from("ibt_registrations")
    .insert({ id: registrationId, ...registration });

  if (insertError) return { error: "Something went wrong — please WhatsApp us instead." };

  // Mirror to Bigin now, so an abandoned checkout still shows as an Enquiry
  // rather than vanishing. Built from the local object because anon cannot
  // SELECT this table. Fire-and-forget: we redirect to Ziina next, and the
  // hourly reconciler re-sends anything this loses.
  syncIbtRegistrationInBackground({
    id: registrationId,
    ...registration,
    status: "Pending",
    created_at: new Date().toISOString(),
    ziina_payment_intent_id: null,
    ziina_status: null,
    payment_provider: stripeEnabled() ? "stripe" : "ziina",
    stripe_session_id: null,
    stripe_payment_intent_id: null,
  });

  const checkout = await startIbtCheckout({
    registrationId,
    plan: "deposit",
    amountAed: DEPOSIT_AED,
    productName: "Special Minds Academy — IBT Training seat deposit",
    email: registration.email,
    origin: await returnOrigin(),
  });
  if ("error" in checkout) return { error: checkout.error };
  redirect(checkout.url);
}
