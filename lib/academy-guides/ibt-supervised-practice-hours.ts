import type { Guide } from "./types";

// The 300 hours: IBAO's IBT Handbook, version 5, sections 3 to 6 and 11.

export const guide: Guide = {
  slug: "ibt-supervised-practice-hours",
  category: "IBT",
  title: "IBT supervised practice: how the 300 hours work",
  metaTitle: "IBT Supervised Practice: How the 300 Hours Work",
  description:
    "How IBAO counts the IBT's 300 supervised hours: when you can start, who can supervise, how much can be online, and the paperwork that makes hours count.",
  keywords: ["IBT supervised practice", "IBT 300 hours", "IBT supervision requirements", "IBT supervisor UAE", "ABA supervision online", "IBAO supervision hours", "who can supervise an IBT"],
  answer:
    "IBAO asks IBT candidates for 300 hours of supervised practice, with 1 hour of supervision for every 30 hours worked, 10 in total. You can start as soon as you've registered and signed a supervision agreement, even before your training is finished. All the supervision can be online, and up to 5 of the 10 hours can be in a group of no more than five.",
  keyFacts: [
    { label: "Practice", value: "300 hours, and all of it can be direct work with learners" },
    { label: "Supervision", value: "10 hours: 1 in every 30 hours of practice" },
    { label: "Online?", value: "Yes, all of it can be remote" },
    { label: "Group supervision", value: "Up to 5 of the 10 hours, in groups of 5 or fewer" },
    { label: "Time allowed", value: "From about 10 weeks to 24 months" },
    { label: "Paperwork", value: "A signed agreement first, then a form for every supervision hour" },
  ],
  sections: [
    {
      id: "when-to-start",
      heading: "When can you start counting IBT hours?",
      blocks: [
        { type: "p", text: "Once you've registered with IBAO and you and your supervisor have both signed the Supervision Agreement in your IBAO accounts. Hours worked before that don't count, however good the work was." },
        { type: "p", text: "You don't have to finish the 40-hour training first. IBAO lets the two overlap, and it often helps: you learn about prompting in the evening and use it the next morning." },
        { type: "note", title: "Already working as an LSA or ABA therapist?", text: "Your past hours can't be added later. If you plan to go for the IBT, register and sign the agreement now, so the work you're already doing starts to count." },
      ],
    },
    {
      id: "ratio",
      heading: "How much supervision do you need?",
      blocks: [
        { type: "p", text: "One hour for every 30 hours of practice, and it has to fall inside each block of 30. You can't work 270 hours and then have ten hours of supervision at the end." },
        {
          type: "table",
          caption: "How long 300 hours takes, and how often you'd meet your supervisor",
          head: ["Hours you work a week", "Weeks to reach 300", "Supervision"],
          rows: [
            ["30", "10", "1 hour every week"],
            ["20", "15", "1 hour every week and a half"],
            ["15", "20", "1 hour every two weeks"],
            ["10", "30", "1 hour every three weeks"],
          ],
        },
        { type: "p", text: "You can have more supervision than that, and early on you should. Only one hour in each block of 30 counts towards the 10. If you'll need more than 24 months from registration, IBAO asks you to contact it." },
      ],
    },
    {
      id: "who-can-supervise",
      heading: "Who can supervise an IBT candidate?",
      blocks: [
        { type: "p", text: "Someone registered with IBAO who meets at least one of these:" },
        {
          type: "list",
          items: [
            "An IBA in good standing",
            "A behaviour analyst credentialed by another board in good standing. IBAO's examples are the BCBA, the BCBA-D, QABA and a state, regional or national licence",
            "A master's or doctorate from an ABAI-accredited programme",
            "A master's or doctorate in a related subject, plus IBAO's required IBA coursework or equivalent",
            "A master's or doctorate and at least 5 years of direct ABA work with supervisory experience, approved by IBAO from a portfolio",
          ],
        },
        { type: "p", text: "You can have more than one supervisor, with a signed agreement for each. IBAO audits the credentials of 10% of supervisors, so ask to see proof before you sign." },
      ],
    },
    {
      id: "paperwork",
      heading: "What paperwork makes the hours count?",
      blocks: [
        { type: "p", text: "A Supervision Documentation Form for every hour of supervision. You fill it in through your IBAO account, IBAO emails your supervisor, and they complete their part. No form, no hour." },
        {
          type: "steps",
          items: [
            { title: "Sign before you start", body: "Request your supervisor in your IBAO dashboard. When they accept, you sign the agreement, then they do." },
            { title: "Keep your own log", body: "Note the date, setting, hours and what you worked on, every day. Rebuilding a month from memory never goes well." },
            { title: "Submit the form the same day", body: "It asks for the period's start and end dates, practice hours, supervision hours, the type and method of supervision, notes and feedback." },
            { title: "Get consent to share information", body: "IBAO makes you, the candidate, responsible for getting the family's consent before you share a learner's data or video with your supervisor." },
            { title: "Fit in your two skills tests", body: "Your supervisor runs [Candidate Skills Testing](/guides/ibt-exam) during these hours. Plan them for after you've had time to practise." },
          ],
        },
      ],
    },
    {
      id: "finding-a-supervisor",
      heading: "How do you find an IBT supervisor in the UAE?",
      blocks: [
        { type: "p", text: "Start with your employer. If you work for a centre, school or agency with a BCBA, IBA or QBA, ask whether they supervise IBT candidates and whether it costs extra. If you don't, IBAO lets all ten hours be remote, so your supervisor doesn't have to be in the UAE." },
        { type: "p", text: "Before you agree, ask:" },
        {
          type: "list",
          items: [
            "Which of IBAO's supervisor criteria do you meet, and are you registered with IBAO?",
            "What do you charge, and what does that cover?",
            "Will you watch me work, live or on video, or only talk about cases?",
            "How soon do you complete your side of the form?",
            "What happens to my hours if one of us has to stop?",
          ],
        },
      ],
    },
    {
      id: "after-you-qualify",
      heading: "Does supervision stop once you're an IBT?",
      blocks: [
        { type: "p", text: "No. IBAO requires at least 1 hour every month for as long as you practise, and calls that an absolute minimum. It recommends an hour for every 4 to 5 hours of work when you're newly certified, learning a new skill or starting with a new learner." },
        { type: "p", text: "Two calendar months without supervision, or without a registered supervisor, makes your account dormant. A dormant IBT can't provide ABA services or renew, and IBAO's public directory shows the status." },
      ],
    },
  ],
  faqs: [
    { q: "Can IBT supervision be done online?", a: "Yes. IBAO's handbook says all the supervision hours may be completed at a distance. The two skills tests can also be done by video call or from a recording." },
    { q: "How long does it take to complete 300 IBT hours?", a: "IBAO says as little as 10 weeks, or up to 24 months. At 20 practice hours a week it takes 15 weeks." },
    { q: "Do school hours as a shadow teacher count?", a: "They can, if the work matches IBAO's training content, such as teaching skills, using behaviour plans and collecting data, and a qualified supervisor has signed the agreement. Ask your supervisor and your school before you rely on it." },
    { q: "Does Special Minds Academy provide the supervised hours?", a: "Our IBT course is the 40 hours of coursework. The 300 hours are separate, and you arrange them with a supervisor who meets IBAO's criteria. Message us if you'd like to ask what's possible." },
    { q: "Can one supervisor take a group of candidates?", a: "Yes, for up to 5 of your 10 hours, in groups of no more than five. The other hours have to be one to one." },
  ],
  sources: ["ibaoIbtHandbook", "ibaoIbt"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["ibt-exam", "how-to-become-an-ibt-in-the-uae", "ibt-requirements", "aba-therapist-licence-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
