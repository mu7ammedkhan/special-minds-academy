import type { Guide } from "./types";

// QABA's middle credential. From QABA's QASP-S requirements, scope and renewal
// pages. QABA's pages give coursework as 180 hours in one place and 188 in
// others; the difference is the separate 8-hour supervision course.

export const guide: Guide = {
  slug: "what-is-qasp-s",
  category: "Analyst level",
  title: "What is QASP-S? QABA's supervisor credential between ABAT and QBA",
  metaTitle: "What Is QASP-S? QABA's Supervisor Credential Explained",
  description:
    "QASP-S is QABA's credential between ABAT and QBA. The degree, 188 hours of coursework, 1,000 fieldwork hours, exam and US$300 fee, explained for the UAE.",
  keywords: ["QASP-S", "QASP-S requirements", "Qualified Autism Services Practitioner Supervisor", "QASP-S exam", "QASP-S vs ABAT", "QASP-S vs QBA", "QABA certification UAE"],
  answer:
    "QASP-S (Qualified Autism Services Practitioner-Supervisor) is QABA's middle credential, between the ABAT technician and the QBA analyst. A QASP-S trains staff and families, follows progress through data and supervises entry-level therapists, under a QBA or another master's-level professional. It needs a bachelor's degree, 188 hours of coursework, 1,000 supervised fieldwork hours and a 125-question exam.",
  keyFacts: [
    { label: "Issued by", value: "QABA, the Qualified Applied Behavior Analysis Credentialing Board" },
    { label: "Degree", value: "Bachelor's from an accredited university, and at least 18 years old" },
    { label: "Coursework", value: "180 hours, plus an 8-hour supervision course (188 in all)" },
    { label: "Fieldwork", value: "1,000 supervised hours, at least 600 of them supervising or developing programmes" },
    { label: "Exam", value: "125 questions (100 scored), 3 hours, 72% to pass" },
    { label: "Fee", value: "US$300, exam included" },
  ],
  sections: [
    {
      id: "what-they-do",
      heading: "What does a QASP-S do?",
      blocks: [
        { type: "p", text: "It's a supervising role on the ground. QABA describes an experienced instructor who can train staff and families, follow goals through the data and supervise entry-level staff, often as the person present where the service happens." },
        { type: "p", text: "A QASP-S still works under someone. QABA says that's a QBA, or another licensed or credentialed professional at master's level or above." },
        {
          type: "table",
          caption: "QABA's three levels",
          head: ["", "ABAT", "QASP-S", "QBA"],
          rows: [
            ["Role", "One-to-one teaching", "Supervises entry-level staff, trains staff and families", "Assesses and oversees programmes"],
            ["Degree", "High school diploma", "Bachelor's", "Master's"],
            ["Coursework", "40 hours", "188 hours", "270 hours"],
            ["Fieldwork", "15 hours", "1,000 hours", "2,000 hours"],
            ["Exam pass mark", "72%", "72%", "Set by QABA"],
          ],
        },
      ],
    },
    {
      id: "requirements",
      heading: "What are the QASP-S requirements?",
      blocks: [
        { type: "p", text: "You need a degree, coursework, fieldwork, a recommendation, a background check and the exam. QABA reviews all of it before it issues the credential." },
        {
          type: "list",
          items: [
            "Coursework: 180 hours of approved, assessment-based ABA training or 12 semester credits, including at least 20 hours of ethics and 15 of autism core knowledge.",
            "Supervision training: a separate 8-hour course.",
            "Fieldwork: 1,000 supervised hours. At least 600 must be supervising or programme development, such as assessments, reviewing data and training staff or parents. Up to 400 can be one-to-one work.",
            "Supervision: 5% of the time you spend on direct services, every month. It can be remote, with at least one contact of an hour in person or by live video.",
            "One professional recommendation, and a background check or your employer's attestation.",
          ],
        },
        { type: "note", title: "Start the coursework first", text: "QABA doesn't count fieldwork done before the first course in your QASP-S sequence. Check the start date before you log any hours." },
      ],
    },
    {
      id: "exam",
      heading: "What is the QASP-S exam like?",
      blocks: [
        { type: "p", text: "It has 125 questions and lasts 3 hours. 100 questions are scored, and the other 25 are unmarked trial questions, so answer all of them. The pass mark is 72%. It's taken online with Premier Proctoring." },
        { type: "p", text: "Unlike the ABAT exam, which you can sit before your fieldwork is finished, QABA wants the QASP-S coursework, fieldwork and recommendation approved first." },
      ],
    },
    {
      id: "is-it-worth-it",
      heading: "Is QASP-S worth it in the UAE?",
      blocks: [
        { type: "p", text: "It suits people who have a bachelor's degree, already work as an ABAT or senior therapist, and want to supervise without doing a master's yet. If you plan to do a master's anyway, compare it with going straight to the QBA." },
        { type: "p", text: "A credential isn't a licence. Abu Dhabi's community development department licenses an Assistant Behaviour Analyst role that asks for a bachelor's or diploma in ABA and a proficiency test from an accredited professional association. Ask it, or your employer, whether QASP-S meets that. [Our licensing guide](/guides/aba-therapist-licence-uae) has the detail." },
        { type: "p", text: "QASP-S also doesn't open every other door. Since 1 October 2025, IBAO no longer accepts the QASP-S bridge course alone for its IBA Addition." },
      ],
    },
    {
      id: "renewal",
      heading: "How do you renew QASP-S?",
      blocks: [
        { type: "p", text: "Every 2 years, with 20 hours of continuing education that include 2 hours of ethics. Your first renewal also needs 2 hours on trauma-informed care. You send proof of supervised fieldwork, and a background check or your employer's attestation. Renewing 31 to 90 days late adds a US$50 fee." },
      ],
    },
  ],
  faqs: [
    { q: "What does QASP-S stand for?", a: "Qualified Autism Services Practitioner-Supervisor. It's issued by QABA and sits between the ABAT and the QBA." },
    { q: "Can a QASP-S supervise an ABAT?", a: "Yes. QABA says an ABAT is supervised by a QASP-S, a QBA or both." },
    { q: "Is a QASP-S the same as a BCaBA?", a: "They sit at a similar level, bachelor's degree and working under an analyst, but they come from different boards. The BCaBA is the BACB's and is closed to new applicants living in the UAE. QABA's credentials are open to them." },
    { q: "Do I have to be an ABAT first?", a: "QABA's QASP-S requirements don't list ABAT as a condition. They ask for the degree, coursework and fieldwork." },
    { q: "Does Special Minds Academy teach QASP-S?", a: "No. We teach IBT coursework now, and you can register interest in our ABAT and IBA training. For QASP-S coursework, use a provider QABA has approved." },
  ],
  sources: ["qabaQasp", "qabaQaspScope", "qabaRenewal", "qabaAbat", "qabaQba", "dcdStandards", "ibaoOct2025", "bacbInternational"],
  checked: "December 2026",
  relatedCourses: ["abat-training", "iba-training"],
  relatedGuides: ["what-is-abat", "iba-vs-bcba-vs-qba", "aba-therapist-licence-uae", "aba-career-path-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
