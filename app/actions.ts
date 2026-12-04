"use server";
import { randomUUID } from "crypto";
import { uaeLeadsClient } from "@/lib/supabase/uae-leads";
import { registerForCohort1 } from "@/app/ibt-training/cohort-1/actions";
import { reserveSeat } from "@/app/ibt-training/pathway/actions";
import { ENQUIRY_COURSES } from "@/lib/academy";
import { LIMITS, TOO_MANY, field, isBot, overLimit, readContact } from "@/lib/form-security";

// Set only on Vercel previews, which run on a placeholder database. There the
// forms stop short of saving or opening a checkout and say so; the live host
// never sets it. Same flag as the contact forms on specialminds.ae.
const PREVIEW = process.env.CONTACT_FORM_PREVIEW_MODE === "1";

export type EnrolState = { error?: string; preview?: boolean };

function missingContact(formData: FormData) {
  return "error" in readContact(formData);
}

// The academy's two IBT checkouts are the specialminds.ae ones, copied as they
// are (app/ibt-training/*/actions.ts): the same ibt_registrations row, the same
// Bigin sync (when its keys are set), the same Ziina payment and the same
// success paths, because the actions send Ziina back to the request's own
// origin. The payment is then marked paid by specialminds.ae's Ziina webhook,
// which updates the same database. Nothing about taking an IBT payment changes
// with the move.

export async function enrolInFull(prev: EnrolState, formData: FormData): Promise<EnrolState> {
  if (PREVIEW) {
    if (missingContact(formData)) return { error: "Please add your name and a way to reach you." };
    return { preview: true };
  }
  return registerForCohort1(prev, formData);
}

export async function reserveWithDeposit(prev: EnrolState, formData: FormData): Promise<EnrolState> {
  if (PREVIEW) {
    if (missingContact(formData)) return { error: "Please add your name and a way to reach you." };
    if (formData.get("terms_accepted") !== "on") return { error: "Please confirm you've read and accept the deposit terms." };
    return { preview: true };
  }
  return reserveSeat(prev, formData);
}

export type EnquiryState = { ok?: boolean; error?: string; preview?: boolean };

/**
 * Interest in a course that isn't taking payment yet (IBA, the LSA course), or
 * a general question. Saved to the same leads table as the main site's
 * enquiries, so it shows on /staff/leads — as a practitioner lead, because
 * these are people training for work, not families buying care. Not sent to
 * the CRM, for the same reason the contact form doesn't send practitioners.
 */
export async function sendAcademyEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // A bot that fills the hidden field is told it worked, and nothing is saved.
  if (isBot(formData)) return { ok: true };
  const courseValue = field(formData, "course", 40) || "not-sure";
  const course = ENQUIRY_COURSES.find((c) => c.value === courseValue)?.label ?? "Not sure yet";
  const background = field(formData, "background", LIMITS.background);
  const page = field(formData, "page", 120);
  const note = field(formData, "message", LIMITS.message);

  const read = readContact(formData);
  if ("error" in read) return { error: read.error };
  const lead = {
    kind: "practitioner",
    ...read.contact,
    service_interest: `Special Minds Academy: ${course}`,
    page: `specialminds.academy${/^\/[\w\-/]*$/.test(page) ? page : "/"}`,
    message: [`Special Minds Academy enquiry: ${course}.`, background && `Background: ${background}.`, note].filter(Boolean).join("\n"),
  };
  if (PREVIEW) return { ok: true, preview: true };
  if (await overLimit("enquiry", 5, 10 * 60_000)) return { error: TOO_MANY };

  // Minted here rather than read back: anon may INSERT into leads but not
  // SELECT it. Leads stay in the UAE database, where staff work them.
  // A missing UAE connection (env vars not set) must show the friendly error,
  // not crash the page.
  try {
    const { error } = await uaeLeadsClient().from("leads").insert({ id: randomUUID(), ...lead });
    if (error) return { error: "Something went wrong — please WhatsApp us instead." };
  } catch {
    return { error: "Something went wrong — please WhatsApp us instead." };
  }
  return { ok: true };
}
