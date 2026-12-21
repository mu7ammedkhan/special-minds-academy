import type { Guide } from "./types";

// QBA. QABA's QBA credential page and its renewal page, read December 2026.

export const guide: Guide = {
  slug: "qba-requirements",
  category: "Analyst level",
  title: "QBA requirements: QABA's degree, coursework, 2,000 hours and exam",
  metaTitle: "QBA Requirements: Degree, Hours, Exam and Cost",
  description:
    "What QABA asks for to become a Qualified Behavior Analyst: a master's degree, 270 hours of coursework, 2,000 fieldwork hours, the exam, fees and renewal rules.",
  keywords: ["QBA requirements", "Qualified Behavior Analyst", "QBA certification UAE", "QABA QBA hours", "QBA exam", "QBA vs BCBA", "become a behaviour analyst UAE"],
  answer:
    "To become a QBA (Qualified Behavior Analyst), you need a master's degree in a related field, 270 hours of approved coursework, 2,000 hours of supervised fieldwork, a recommendation, a background check and a pass in QABA's exam. At least 1,200 of the hours must be indirect work, such as assessments and training others. The application and exam fee is US$350.",
  keyFacts: [
    { label: "Degree", value: "Master's in a related field" },
    { label: "Coursework", value: "270 hours, including 20 each in ethics, autism and supervision" },
    { label: "Fieldwork", value: "2,000 hours: at least 1,200 indirect, at most 800 direct" },
    { label: "Exam", value: "125 questions in 3 hours, 100 of them scored" },
    { label: "Fee", value: "US$350, or US$225 for a retake" },
    { label: "Renewal", value: "Every 2 years, with 32 CEUs" },
  ],
  sections: [
    {
      id: "hours",
      heading: "How do the 2,000 fieldwork hours work?",
      blocks: [
        { type: "p", text: "QABA splits them in two. Direct hours are time spent working with a learner. Indirect hours are the work of an analyst: analysing data, assessing, writing programmes, and training staff and parents. That second group has to be at least 60% of the total, and can be all of it." },
        {
          type: "table",
          caption: "QABA's fieldwork rules",
          head: ["Rule", "Detail"],
          rows: [
            ["When you can start", "Not before the first day of your first QBA course"],
            ["Monthly pace", "At least 20 hours and no more than 140"],
            ["Time limit", "All hours within 7 years"],
            ["Supervision", "5% of your hours in each period, live and not by recording"],
            ["Group supervision", "No more than half of the supervision time"],
            ["Paperwork", "QABA's own log every 30 days, kept for 7 years"],
          ],
        },
        { type: "p", text: "At the maximum of 140 hours a month, 2,000 hours takes a little over 14 months. At 80 a month, it takes 25. People already working in ABA should count how much of their week is really indirect before they plan a finish date." },
        { type: "note", title: "Started before 1 January 2026?", text: "QABA lets you qualify with 1,500 hours if you finish within three years of your start date, and no later than 1 January 2029. After that, the 2,000-hour rule applies." },
      ],
    },
    {
      id: "supervisor",
      heading: "Who can supervise QBA hours?",
      blocks: [
        {
          type: "list",
          items: [
            "A QBA who has been certified for at least a year",
            "A certified behaviour analyst from an accredited certifying body, certified for at least a year",
            "A licensed behaviour analyst, or a licensed psychologist who can show that ABA is in their scope of practice",
          ],
        },
        { type: "p", text: "Sign the contract before you count any hours. It should name both of you, list the supervisor's credentials and number, and say what each person expects. Your supervisor's certification has to stay active the whole time." },
      ],
    },
    {
      id: "steps",
      heading: "What are the steps to become a QBA?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Check your master's degree", body: "QABA names ABA, psychology and special education, and accepts related fields. Send it your transcript if you aren't sure." },
            { title: "Enrol in coursework", body: "Use a provider QABA has already approved, or map a university programme to its competencies worksheet." },
            { title: "Agree supervision and log hours", body: "Start only after your first class." },
            { title: "Send your documents", body: "ID, degree, coursework certificate, background check, recommendation, and your supervisor's details." },
            { title: "Sit the exam", body: "3 hours, 125 questions. If you don't pass, you can retake it after 30 days, up to 4 times in a year." },
          ],
        },
      ],
    },
    {
      id: "after",
      heading: "What changes once you're a QBA?",
      blocks: [
        { type: "p", text: "QABA treats you as an independent practitioner, so you no longer need a supervisor. You renew every two years with 32 CEUs, at least 3 of them in ethics. Your first renewal also needs 2 hours on trauma-informed care and 2 on people with more than one diagnosis." },
        { type: "p", text: "The credential isn't a licence. To work as a behaviour analyst in the UAE, you may also need approval from the regulator. [Do ABA therapists need a licence?](/guides/aba-therapist-licence-uae) shows which one." },
      ],
    },
    {
      id: "qba-or-iba",
      heading: "QBA or IBA: which should you choose?",
      blocks: [
        { type: "p", text: "Start with your degree. IBAO's IBA has a route for people with a bachelor's degree or two years of post-secondary study. The QBA needs a master's. If you have one, compare the hours, the exam and what your employer recognises. [IBA vs BCBA vs QBA](/guides/iba-vs-bcba-vs-qba) sets them side by side." },
      ],
    },
  ],
  faqs: [
    { q: "Can I become a QBA with a bachelor's degree?", a: "No, QABA asks for a master's as a minimum. With a bachelor's degree, look at QABA's QASP-S or IBAO's IBA instead." },
    { q: "Can I get the QBA while living in the UAE?", a: "Yes. QABA's credentials are international. You'll need approved coursework, a qualified supervisor, who can work with you by live video, and QABA's exam." },
    { q: "Do my hours as a therapist count?", a: "Up to 800 direct hours can count, if they were supervised and done after you started your coursework. Earlier hours can't be added later." },
    { q: "How long does the QBA take?", a: "Plan for about one and a half to three years after your master's, depending on how many fieldwork hours you can log each month." },
  ],
  sources: ["qabaQba", "qabaRenewal"],
  checked: "December 2026",
  relatedCourses: ["iba-training", "ibt-training"],
  relatedGuides: ["iba-vs-bcba-vs-qba", "iba-requirements", "what-is-qasp-s", "aba-therapist-licence-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
