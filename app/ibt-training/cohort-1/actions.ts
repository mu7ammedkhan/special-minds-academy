"use server";
import { randomUUID } from "crypto";
import { redirect } from "next/navigation";
import { TOO_MANY, isBot, overLimit, readContact, returnOrigin } from "@/lib/form-security";
import { createClient } from "@/lib/supabase/server";
import { startIbtCheckout } from "@/lib/ibt-checkout.server";
import { stripeEnabled } from "@/lib/stripe";
import { IBT_COHORT_1 } from "@/lib/ibt";
import { syncIbtRegistrationInBackground } from "@/lib/bigin";

export type RegisterState = { error?: string };

export async function registerForCohort1(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  // A bot that fills the hidden field gets a plain error and nothing is saved.
  if (isBot(formData)) return { error: "Something went wrong — please WhatsApp us instead." };
  const read = readContact(formData);
  if ("error" in read) return { error: read.error };
  // The other forms accept a phone number alone. Here the email is what a
  // payment unlocks the course by, so without one they'd pay and stay locked out.
  if (!read.contact.email) return { error: "Please add your email address. Your course opens with it." };
  // Each attempt writes a row and opens a payment session, so cap it.
  if (await overLimit("ibt-checkout", 5, 10 * 60_000)) return { error: TOO_MANY };
  const registration = {
    ...read.contact,
    cohort: IBT_COHORT_1.slug,
    amount_paid: IBT_COHORT_1.coursePriceAed,
  };

  // Generated up front (rather than read back after insert) because anon
  // only has an INSERT policy on this table, not SELECT — see
  // supabase/migrations/0015_ibt_training_registrations.sql.
  const registrationId = randomUUID();

  const supabase = await createClient();
  const { error: insertError } = await supabase
    .from("ibt_registrations")
    .insert({ id: registrationId, ...registration });

  if (insertError) return { error: "Something went wrong — please WhatsApp us instead." };

  // Full-price route (no deposit), so the CRM records the whole course fee.
  // See the note in the pathway action on why the row is rebuilt locally.
  syncIbtRegistrationInBackground({
    id: registrationId,
    ...registration,
    is_deposit: false,
    balance_due_aed: null,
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
    plan: "full",
    amountAed: IBT_COHORT_1.coursePriceAed,
    productName: "Special Minds Academy — IBT Training (Cohort 1)",
    email: registration.email,
    origin: await returnOrigin(),
  });
  if ("error" in checkout) return { error: checkout.error };
  redirect(checkout.url);
}
