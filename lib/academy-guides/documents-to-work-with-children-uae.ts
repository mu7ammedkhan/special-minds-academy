import type { Guide } from "./types";

// Documents. u.ae "Preparing to work" (updated 24 September 2026), MOFA's
// attestation service page, ADEK Student Protection Policy v1.1 s.6.1. u.ae's
// police clearance page no longer opened, so no fees or validity are quoted.

export const guide: Guide = {
  slug: "documents-to-work-with-children-uae",
  category: "Careers and training",
  title: "Documents you need to work with children in the UAE: attestation, police clearance and more",
  metaTitle: "Documents to Work With Children in the UAE",
  description:
    "The documents UAE schools and centres ask for, how to get a foreign degree attested step by step, where to get police clearance, and how to avoid delays.",
  keywords: ["police clearance certificate for school job UAE", "degree attestation UAE", "documents for teaching assistant job Dubai", "certificate attestation MOFA", "background check school UAE", "LSA documents"],
  answer:
    "Expect to show your passport, visa, highest qualification, training certificates, references and a police clearance. If your degree is from abroad, it usually has to be attested in the country that issued it, then by the UAE embassy there, and by the UAE Ministry of Foreign Affairs. Start with attestation, because it takes the longest and is hard to do from the UAE.",
  keyFacts: [
    { label: "Slowest item", value: "Attesting a foreign degree" },
    { label: "Order", value: "Issuing country's foreign ministry, UAE embassy there, then MOFA" },
    { label: "Police clearance", value: "From the UAE, and often from countries you've lived in" },
    { label: "Abu Dhabi schools", value: "Must do criminal record checks for staff" },
  ],
  sections: [
    {
      id: "list",
      heading: "Which documents will you be asked for?",
      blocks: [
        {
          type: "table",
          caption: "A typical list for school and centre jobs",
          head: ["Document", "Notes"],
          rows: [
            ["Passport and photo", "The UAE asks for at least six months' validity when you arrive"],
            ["Visa and Emirates ID", "If you already live here"],
            ["Highest certificate", "Attested, if it's from abroad and the job needs it"],
            ["Training certificates", "With hours, dates and the provider's name"],
            ["Police clearance", "Recent. Ask how old it can be"],
            ["Two references", "One from your latest employer"],
            ["Experience letters", "Job title, dates and duties, on headed paper"],
            ["First aid and child protection", "If you have them. The school may train you"],
          ],
        },
        { type: "p", text: "In Abu Dhabi, ADEK's Student Protection Policy says staff and volunteers must be vetted before they work where students are. That includes criminal record checks from the country you're being hired from." },
      ],
    },
    {
      id: "attestation",
      heading: "How do you get a foreign degree attested?",
      blocks: [
        { type: "p", text: "Attestation confirms that the stamps and signatures on a document are real. It doesn't judge your degree." },
        {
          type: "steps",
          items: [
            { title: "Ask what the job needs", body: "Some roles need the degree attested, some the school certificate and some neither." },
            { title: "Attest it where it was issued", body: "Many countries want the university or education authority to confirm it first, then their foreign ministry." },
            { title: "UAE embassy or consulate in that country", body: "Apply through the UAE Ministry of Foreign Affairs' website or app." },
            { title: "Finish with MOFA", body: "Its website says 3 to 5 business days inside the UAE when a courier is used. From abroad, allow 3 to 7, or about 15 for some countries." },
            { title: "Translate if needed", body: "Documents should be in Arabic or English, or have a certified legal translation." },
          ],
        },
        { type: "note", title: "Don't laminate it", text: "MOFA won't accept a laminated document. If yours already is, ask the university for a new original." },
      ],
    },
    {
      id: "recognition",
      heading: "Is attestation the same as recognition?",
      blocks: [
        { type: "p", text: "No. Some professions also need the UAE's education authorities to confirm your university degree. That's a separate application, and licensing bodies often run their own checks as well. Ask the employer for the exact name of each step, so you don't pay for the wrong one." },
      ],
    },
    {
      id: "police",
      heading: "Where do you get a police clearance certificate?",
      blocks: [
        { type: "p", text: "In the UAE, you apply online through the Ministry of Interior or Dubai Police. Ask your employer which one they accept. Fees and validity change, so check the official site or app and not a blog." },
        { type: "p", text: "If you've lived elsewhere recently, you may need one from that country too. Some take weeks and need fingerprints, so order it early. Certificates get old, so don't get everything six months before you apply." },
      ],
    },
  ],
  faqs: [
    { q: "Can I get my degree attested from inside the UAE?", a: "The steps in the issuing country have to happen there. Family or an attestation company can often do it for you. Check the company carefully, because it will hold your original." },
    { q: "Do I need to attest my IBT certificate?", a: "We haven't seen a rule asking for it. Employers can check a credential in the board's online directory. Ask yours if they want anything more." },
    { q: "What if I have a criminal record?", a: "Tell the employer before the check finds it, and ask how they decide. Some offences will rule out work with children." },
    { q: "Who pays for these documents?", a: "The government says the employer pays recruitment costs. Personal documents, such as attestation, are often paid by the applicant, so ask before you spend anything." },
  ],
  sources: ["uaePreparing", "mofaAttestation", "adekProtection", "uaeFraud"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["shadow-teacher-qualifications-uae", "aba-therapist-licence-uae", "aba-therapist-and-lsa-cv", "moving-to-the-uae-with-an-rbt-or-bcba"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
