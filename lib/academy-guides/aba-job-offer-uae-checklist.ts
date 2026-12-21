import type { Guide } from "./types";

// Job offers. All rules from u.ae's private sector employment pages, read
// December 2026: job offers (updated 14 Oct 2026), contracts and probation (12
// Aug 2026), hours (12 Aug 2026), wages, leave, fraud tips (10 Nov 2026). No pay
// figures: published UAE ranges contradict each other.

export const guide: Guide = {
  slug: "aba-job-offer-uae-checklist",
  category: "Careers and training",
  title: "ABA and LSA job offers in the UAE: what to check before you sign",
  metaTitle: "UAE Job Offer Checklist for ABA Therapists and LSAs",
  description:
    "What to check in a UAE job offer for ABA and LSA roles: contract, probation, notice, hours, leave, pay and licence costs, with the official rules explained.",
  keywords: ["ABA therapist contract UAE", "LSA contract Dubai", "UAE job offer checklist", "probation period UAE", "LSA salary Dubai", "ABA therapist salary Dubai", "shadow teacher contract"],
  answer:
    "Check who employs you, your job title, basic salary, hours, holiday pay, probation, notice and who pays for licences and supervision. For private sector jobs, the offer should come through the Ministry of Human Resources and Emiratisation (MOHRE), and your contract should match it. Probation can't be longer than six months. Never start work on a visit visa.",
  keyFacts: [
    { label: "Probation", value: "Up to 6 months, and it can't be extended" },
    { label: "Leaving in probation", value: "1 month's notice to join another UAE employer, 14 days to leave the country" },
    { label: "Normal hours", value: "8 a day or 48 a week" },
    { label: "Annual leave", value: "30 days a year, after one year" },
    { label: "Minimum wage", value: "None set in the UAE Labour Law" },
    { label: "Recruitment costs", value: "Paid by the employer" },
  ],
  sections: [
    {
      id: "official-offer",
      heading: "What should a proper job offer look like?",
      blocks: [
        { type: "p", text: "In the private sector, the UAE government says you should get an offer letter issued through MOHRE and signed by the employer. It should be in Arabic and English, plus a third language if you need one. You can check its reference number on MOHRE's website. The contract you sign later should match the offer, and it's for a fixed term." },
        { type: "p", text: "A PDF from an agency isn't the same thing. If someone asks you to pay for the visa or \"processing\", stop. The government says recruitment costs are the employer's to pay." },
        { type: "note", title: "Free zones and families", text: "Some free zones have their own employment rules, and a job with a family may be set up differently. Ask which law your contract is under, and check with that authority." },
      ],
    },
    {
      id: "rules",
      heading: "What are your basic rights?",
      blocks: [
        {
          type: "table",
          caption: "Private sector rules, from the UAE government portal",
          head: ["Topic", "Rule"],
          rows: [
            ["Probation", "Six months at most. The employer must give 14 days' written notice to end it"],
            ["Changing jobs in probation", "One month's written notice. The new employer may have to repay recruitment costs"],
            ["Leaving the UAE in probation", "14 days' written notice"],
            ["Hours", "8 a day or 48 a week, with a break of at least an hour after five hours in a row"],
            ["Overtime", "No more than two extra hours a day, paid at 25% extra on basic salary, or more at night"],
            ["Leave", "30 days' paid leave after a year. Two days a month between six months and a year"],
            ["Pay date", "Due on the first day of the month for the month before, through the Wage Protection System"],
            ["Passport", "You have the right to keep it"],
          ],
        },
      ],
    },
    {
      id: "aba-questions",
      heading: "What should you ask in ABA and school jobs?",
      blocks: [
        {
          type: "list",
          items: [
            "How many hours are with children, and how many are paid for notes, preparation and travel?",
            "What happens to my pay if a child cancels, or during school holidays?",
            "Who supervises me, how often, and is that time paid?",
            "Which licence do I need, who applies and who pays?",
            "Who pays if you send me on a course, and do I owe it back if I leave?",
            "How many children will I see, and how far apart are they?",
            "Is there a clause that stops me working for another centre later?",
          ],
        },
        { type: "p", text: "The law lets an employer limit you from competing after you leave. The limit has to be reasonable in time, place and type of work, and no longer than two years. Read it before you sign." },
      ],
    },
    {
      id: "pay",
      heading: "How do you know if the salary is fair?",
      blocks: [
        { type: "p", text: "We don't publish figures here, because the ranges you'll find online for the UAE contradict each other. The labour law doesn't set a minimum either. So compare offers like for like:" },
        {
          type: "steps",
          items: [
            { title: "Separate basic salary from allowances", body: "Overtime and unused leave are worked out on the basic salary." },
            { title: "Work out the hourly rate", body: "Divide monthly pay by all your hours, including travel and notes." },
            { title: "Count the months", body: "Ten months of pay and twelve months of pay aren't the same job." },
            { title: "Add what they cover", body: "Visa, medical insurance, licence, supervision and training can be worth a lot." },
            { title: "Ask three people", body: "Colleagues, your course group and recruiters will give you a better picture than a website." },
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "Can I start work while my visa is being processed?", a: "Don't work on a visit or tourist visa, even unpaid. The UAE prohibits it for both the worker and the employer. Ask your employer to confirm in writing when your work permit is active." },
    { q: "Can an employer keep my passport?", a: "No. The government portal lists keeping your own passport among your rights. If someone holds it, ask for it back, and contact MOHRE if they refuse." },
    { q: "What if my salary is late?", a: "Raise it in writing first. You can then make a complaint to MOHRE, which monitors payments through the Wage Protection System." },
    { q: "Are LSAs paid during school holidays?", a: "It depends on the contract, so get it in writing. Ask about winter, spring and summer separately." },
  ],
  sources: ["uaeJobOffers", "uaeContracts", "uaeHours", "uaeWages", "uaeLeave", "uaeFraud", "uaePreparing"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["aba-therapist-interview-questions", "freelance-aba-therapist-uae", "aba-work-settings", "aba-therapist-licence-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
