import type { Guide } from "./types";

// Freelance and part-time work. u.ae work permits page (updated 19 October 2026).
// Whether an ABA session needs a professional licence as well depends on the
// authority, so the guide sends readers there.

export const guide: Guide = {
  slug: "freelance-aba-therapist-uae",
  category: "Careers and training",
  title: "Can you work as a freelance or part-time ABA therapist or LSA in the UAE?",
  metaTitle: "Freelance or Part-Time ABA Therapist and LSA in the UAE",
  description:
    "The permits behind freelance, part-time and private work with children in the UAE, why a permit isn't a licence, and how to protect yourself with families.",
  keywords: ["freelance ABA therapist Dubai", "part time LSA Dubai", "freelance shadow teacher UAE", "private tutor permit UAE", "part time work permit UAE", "home ABA therapist UAE"],
  answer:
    "Yes, with the right permit. It's illegal to work in the UAE without one. The Ministry of Human Resources and Emiratisation (MOHRE) issues part-time and freelance work permits, and a separate free permit for private lessons. If you give ABA therapy, you may also need a professional licence, and an IBT or ABAT needs a supervisor whoever pays them.",
  keyFacts: [
    { label: "Part-time permit", value: "Lets you work for more than one employer, with the ministry's approval" },
    { label: "Freelance permit", value: "For individuals who work without an employer's sponsorship" },
    { label: "Private teacher permit", value: "Free, lasts 2 years, for private lessons only" },
    { label: "Also check", value: "The professional licence, supervision and your current contract" },
  ],
  sections: [
    {
      id: "permits",
      heading: "Which permit fits which kind of work?",
      blocks: [
        {
          type: "table",
          caption: "MOHRE permits for flexible work, from the UAE government portal",
          head: ["Permit", "Who it's for", "Example"],
          rows: [
            ["Part-time", "Working fewer hours than full time, for one or more employers", "Mornings at a nursery, afternoons at a centre"],
            ["Temporary", "A limited job for another company, then back to your employer", "Covering a colleague's leave at another centre"],
            ["Freelance", "Self-employed people who aren't sponsored by an employer", "Running parent workshops under your own name"],
            ["Private teacher", "Private lessons to students, by people who qualify", "Tutoring maths or reading after school"],
            ["Family-sponsored resident", "A company hiring someone on a spouse's or parent's visa", "An LSA job at a school while you're on a family member's visa"],
          ],
        },
        { type: "p", text: "Being on a family visa doesn't mean you can work without a permit. Your employer applies for one." },
      ],
    },
    {
      id: "licence",
      heading: "Is a permit enough to give ABA therapy?",
      blocks: [
        { type: "p", text: "Not always. A work permit says you may work. A professional licence says you may do a regulated job. MOHRE's own rules say that a worker in a job that needs a licence must meet its conditions. The private teacher permit covers lessons, so don't assume it covers therapy." },
        { type: "p", text: "Before you take a private client, ask the authority for your emirate whether what you plan to do needs a licence, and whether an individual can hold one. [ABA licensing in the UAE](/guides/aba-therapist-licence-uae) lists who to ask." },
      ],
    },
    {
      id: "supervision",
      heading: "Can an IBT or ABAT work alone?",
      blocks: [
        { type: "p", text: "No. Both credentials are for people who carry out programmes that a behaviour analyst designs and oversees. An IBT needs at least an hour of supervision a month, and an ABAT needs 5% of direct hours. So if a family wants to hire you directly, someone qualified has to write the programme and supervise you, and their fee needs to be part of the cost." },
        { type: "p", text: "An LSA in a school works under the teacher's direction, whoever pays. In Abu Dhabi, a one-to-one assistant paid for by parents still has to be accepted by the school. [The guide to job titles](/guides/shadow-teacher-lsa-inclusion-assistant-difference) explains it." },
      ],
    },
    {
      id: "protect",
      heading: "How do you protect yourself with private families?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Check your current contract", body: "Your employer's permission or a non-compete clause may apply, even for weekends." },
            { title: "Write down the agreement", body: "Hours, rate, cancellations, holidays, notice, and what happens if the child is ill." },
            { title: "Agree the limits", body: "You're there for the child's programme, not for cooking, cleaning or looking after the other children." },
            { title: "Never be the only adult at home", body: "Ask for a parent or another adult to be in the house. It protects the child and you." },
            { title: "Keep proper notes", body: "The same as you would at a centre, stored safely." },
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "Can I work for two centres at the same time?", a: "It's possible with a part-time work permit and the ministry's approval. Read both contracts, because either employer may have limits." },
    { q: "What happens if I work without a permit?", a: "It's illegal, and both the worker and the employer can be penalised. It also leaves you without protection if you aren't paid." },
    { q: "Is the private teacher permit free?", a: "Yes. The UAE government portal says it's free and lasts two years. Giving private lessons without it can lead to fines." },
    { q: "Do I need insurance as a freelancer?", a: "Ask about professional liability insurance before you take a client. Centres usually cover their staff, and a freelancer has to arrange it alone." },
  ],
  sources: ["uaePermits", "ibaoIbtHandbook", "qabaAbat", "adekInclusion"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["aba-job-offer-uae-checklist", "aba-therapist-licence-uae", "aba-work-settings", "keep-ibt-or-abat-active"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
