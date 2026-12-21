import type { Guide } from "./types";

// Reading an IEP. ADEK Inclusion Policy v1.3: DLP definition p.3, tiers p.5,
// reviews three times a year and tracking every four weeks, p.12.

export const guide: Guide = {
  slug: "how-to-read-an-iep",
  category: "Supporting children in class",
  title: "How to read an IEP or learning plan, and use it every day",
  metaTitle: "How to Read an IEP: A Guide for LSAs",
  description:
    "What's in an individual education plan, what DLP means in Abu Dhabi, how often plans are reviewed, and how an LSA turns a written target into daily practice.",
  keywords: ["how to read an IEP", "IEP for LSA", "documented learning plan ADEK", "IEP UAE schools", "SMART targets SEN", "individual education plan example"],
  answer:
    "An IEP, or individual education plan, sets out a child's learning targets, the support they'll get and how progress is measured. Start with the targets, then look for who does what and how it's recorded. Turn each target into something you can see and count today. In Abu Dhabi, ADEK's name for these plans is a documented learning plan (DLP).",
  keyFacts: [
    { label: "Read first", value: "The targets, then the support, then how it's measured" },
    { label: "Abu Dhabi name", value: "Documented learning plan (DLP), which includes IEPs and behaviour support plans" },
    { label: "ADEK reviews", value: "At least three times a year" },
    { label: "ADEK tracking", value: "Progress toward targets at least every four weeks" },
  ],
  sections: [
    {
      id: "whats-in-it",
      heading: "What's in an IEP?",
      blocks: [
        {
          type: "table",
          caption: "The parts of a plan, and what to look for",
          head: ["Part", "What it tells you", "Your question"],
          rows: [
            ["Strengths and interests", "What to build on", "What can I use to start a task?"],
            ["Needs", "What gets in the way", "When does this show up in the day?"],
            ["Targets", "What should change, by when", "What would I see if this was met?"],
            ["Support and changes to work", "What adults and materials do", "Which of these is my job?"],
            ["How it's measured", "What counts as progress", "What do I write down, and how often?"],
            ["Review date", "When it's checked", "What will they need from me?"],
          ],
        },
      ],
    },
    {
      id: "tiers",
      heading: "What do DLP and Tier 1, 2 and 3 mean in Abu Dhabi?",
      blocks: [
        { type: "p", text: "ADEK uses documented learning plan as an umbrella term for IEPs, individual support plans, behaviour support plans and advanced learning plans. School staff, parents and, where it makes sense, the student agree it together." },
        {
          type: "list",
          items: [
            "Tier 1 is good teaching for everyone, given by the class teacher.",
            "Tier 2 is targeted help for some students.",
            "Tier 3 is intensive, individual support, sometimes with outside specialists.",
          ],
        },
        { type: "p", text: "Students at Tier 2 and Tier 3 must have a DLP. Schools in Dubai and the other emirates may use different names, so ask which document is the current one." },
      ],
    },
    {
      id: "into-practice",
      heading: "How do you turn a target into daily practice?",
      blocks: [
        { type: "p", text: "Take this target: \"By March, Omar will follow a two-step instruction in class, without an adult repeating it, in 4 out of 5 chances.\"" },
        {
          type: "steps",
          items: [
            { title: "Find the behaviour", body: "He does both steps. Looking at the teacher or starting the first step isn't enough." },
            { title: "Find the chances", body: "Two-step instructions happen at arrival, before each lesson and at tidy-up. That's five a day without adding anything." },
            { title: "Decide the help", body: "Wait ten seconds. Then point to the picture of step two. Don't repeat the words." },
            { title: "Record it simply", body: "Five boxes on a card: tick for alone, P for prompted." },
            { title: "Tell the teacher weekly", body: "\"Three out of five, up from one. Tidy-up is still hard.\"" },
          ],
        },
        { type: "p", text: "[ABA data collection methods](/guides/aba-data-collection-methods) shows other ways to record, if ticks don't fit the target." },
      ],
    },
    {
      id: "poor-target",
      heading: "What if a target is vague?",
      blocks: [
        { type: "p", text: "\"Omar will improve his listening\" can't be practised or measured. Don't rewrite the plan yourself. Ask the teacher or head of inclusion: \"What would you like to see him doing by the end of term?\" Their answer is usually a better target, and they can put it in the plan." },
      ],
    },
  ],
  faqs: [
    { q: "Am I allowed to see the child's IEP?", a: "You need the parts that affect your work, so ask for them. The plan is confidential. Read it at school, don't photograph it, and don't discuss it with other parents or staff who aren't involved." },
    { q: "What's the difference between an IEP and a behaviour plan?", a: "An IEP covers learning targets. A behaviour plan says how to prevent and respond to a particular behaviour. A child can have both, and they should agree with each other." },
    { q: "Who writes the IEP?", a: "Usually the inclusion team with the teacher and parents, and specialists where they're involved. LSAs don't normally write it, but your notes should shape it." },
    { q: "How often is an IEP reviewed?", a: "In Abu Dhabi, ADEK requires at least three reviews a year, with progress tracked at least every four weeks. Elsewhere, look for the review date on the plan." },
  ],
  sources: ["adekInclusion"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["behaviour-intervention-plan", "aba-data-collection-methods", "adapting-classwork", "working-with-the-class-teacher"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
