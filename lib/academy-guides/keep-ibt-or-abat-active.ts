import type { Guide } from "./types";

// Staying certified. IBAO IBT Handbook v5, section 11; QABA ABAT page and
// renewal page. IBAO's handbook doesn't state a renewal fee, so none is given.

export const guide: Guide = {
  slug: "keep-ibt-or-abat-active",
  category: "Careers and training",
  title: "How to keep your IBT or ABAT active: CEUs, supervision and renewal",
  metaTitle: "IBT and ABAT Renewal: CEUs, Supervision, Deadlines",
  description:
    "What you have to do after you qualify: IBT and ABAT continuing education, monthly supervision, renewal dates, and what happens if you let either one lapse.",
  keywords: ["IBT renewal", "ABAT renewal", "IBT CEUs", "ABAT CEUs", "IBT dormant", "IBAO continuing education", "QABA renewal fee"],
  answer:
    "Both credentials need continuing education and ongoing supervision. An IBT needs 8 CEUs, at 4 a year, and at least 1 hour of supervision every month. An ABAT renews every 2 years with at least 12 CEUs, and needs supervision for 5% of direct hours every 30 days. Miss two months of supervision and your IBT goes dormant.",
  keyFacts: [
    { label: "IBT CEUs", value: "8, at 4 a year: ethics, cultural diversity and ABA topics" },
    { label: "IBT supervision", value: "At least 1 hour a month" },
    { label: "ABAT CEUs", value: "12 every 2 years, at least 1 in ethics" },
    { label: "ABAT supervision", value: "5% of direct hours in every 30 days" },
    { label: "Biggest risk", value: "Changing jobs and losing your supervisor" },
  ],
  sections: [
    {
      id: "compare",
      heading: "What does each board ask for?",
      blocks: [
        {
          type: "table",
          caption: "Staying certified: IBT and ABAT",
          head: ["", "IBT (IBAO)", "ABAT (QABA)"],
          rows: [
            ["Continuing education", "4 CEUs a year: 1 ethics, 1 cultural diversity and awareness, 2 ABA", "12 CEUs every 2 years, at least 1 in ethics"],
            ["Supervision", "At least 1 hour a month. More when you're new or have a new case", "5% of direct hours every 30 days, with one live contact of at least an hour"],
            ["Remote supervision?", "Yes", "Yes, on a private video platform"],
            ["Supervisor", "Registered with IBAO and meets its rules", "Verifies your supervision at renewal"],
            ["Background check", "Not listed in the handbook", "A current check, or a form from your employer"],
            ["If you miss it", "Dormant after 2 months without supervision", "Late fees, then a new application and exam"],
          ],
        },
        { type: "p", text: "The IBT minimum is low, and IBAO says so. Its handbook suggests an hour of supervision for every 4 to 5 hours of practice when you're newly certified, learning a new skill or starting with a new learner." },
      ],
    },
    {
      id: "dormant",
      heading: "What happens if your IBT goes dormant?",
      blocks: [
        { type: "p", text: "It happens after two calendar months with no supervision, or with no supervisor in your account. The public directory then shows \"Dormant\" beside your name. You can't provide ABA services and you can't renew. To fix it, add a supervisor or complete the missing supervision, and your account goes back to active." },
      ],
    },
    {
      id: "late-abat",
      heading: "What happens if you renew your ABAT late?",
      blocks: [
        {
          type: "table",
          caption: "QABA's late renewal rules",
          head: ["How late", "What it costs you"],
          rows: [
            ["More than 30 days, up to 90", "US$50 on top of the renewal fee"],
            ["More than 90 days", "US$100 on top of the renewal fee"],
            ["A whole 2-year period", "Apply again and retake the exam"],
          ],
        },
        { type: "p", text: "You can renew up to 60 days early. If you're taking a break, for example to have a baby, QABA has an inactive status. There's a US$50 fee to pause and another to restart, and you can use it once per cycle." },
      ],
    },
    {
      id: "ceus",
      heading: "Which training counts as a CEU?",
      blocks: [
        { type: "p", text: "Live or online workshops, seminars and courses on ABA usually count for both boards, if you can prove it. Keep a certificate that shows the topic, the length, the date and who taught it. QABA also wants the presenter's printed name and signature, and a presenter with a master's degree or higher in a related field. It accepts only 2 CEUs from seminars by providers it hasn't approved." },
        {
          type: "steps",
          items: [
            { title: "Make one folder", body: "Save every certificate on the day you get it, named with the date and topic." },
            { title: "Do ethics first", body: "Both boards need it, and it's the one people forget." },
            { title: "Put supervision in your calendar", body: "Book a fixed date each month, not \"when we have time\"." },
            { title: "Ask before you resign", body: "Find out who will supervise you after your last day." },
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "Do I need supervision if I'm not working in ABA at the moment?", a: "For the IBT, an account with no supervision for two months goes dormant, whatever the reason. For the ABAT, ask QABA about inactive status before your deadline." },
    { q: "Can my employer pay for CEUs?", a: "Many do, or run their own training. Ask at the job offer stage, and ask whether internal sessions come with a certificate your board will accept." },
    { q: "Does the 40-hour course count as CEUs?", a: "The 40 hours are a requirement for getting certified. Plan separate training for your continuing education, and ask your board if you're unsure about a course." },
    { q: "Can I hold both IBT and ABAT?", a: "Yes, but you'll keep up two sets of rules and fees. Check whether one supervisor meets both boards' requirements, and whether an employer needs both." },
  ],
  sources: ["ibaoIbtHandbook", "qabaAbat", "qabaRenewal"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "abat-training"],
  relatedGuides: ["ibt-supervised-practice-hours", "getting-the-most-from-aba-supervision", "abat-requirements", "ibt-requirements"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
