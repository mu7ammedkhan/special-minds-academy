import type { Guide } from "./types";

// Burnout. Slowiak and DeLongchamp (2021), 826 practitioners, 72% medium to high;
// Dounavi, Fennell and Early (2019), 92 professionals; Novack and Dixon (2019), a
// review of 5 studies. Mostly US samples, and the guide says so.

export const guide: Guide = {
  slug: "aba-therapist-burnout",
  category: "Careers and training",
  title: "Burnout in ABA and learning support: early signs and what helps",
  metaTitle: "ABA Therapist and LSA Burnout: Signs and What Helps",
  description:
    "Burnout is common in ABA. What the research says, the early signs in therapists and LSAs, what you can change this week, and what your employer should change.",
  keywords: ["ABA therapist burnout", "LSA burnout", "teaching assistant burnout", "RBT burnout", "ABA therapist stress", "self care for therapists"],
  answer:
    "Burnout is exhaustion and distance from your work that rest doesn't fix. It's common: in one survey of 826 ABA practitioners, 72% reported medium to high levels. Heavy workloads make it worse, and support from supervisors and colleagues seems to help. Act on the early signs, change what you can this week, and ask your employer for the rest.",
  keyFacts: [
    { label: "How common", value: "72% of 826 ABA practitioners reported medium to high burnout (2021)" },
    { label: "Linked to", value: "Excessive work demands" },
    { label: "Early sign", value: "You dread a child you used to enjoy" },
    { label: "Not a fix", value: "A weekend off, if nothing changes on Monday" },
  ],
  sections: [
    {
      id: "signs",
      heading: "What are the early signs?",
      blocks: [
        {
          type: "table",
          caption: "Tired, or burning out?",
          head: ["Ordinary tiredness", "Something more"],
          rows: [
            ["You're worn out on Thursday, fine by Sunday", "You wake up tired after a week off"],
            ["A bad session bothers you", "Nothing about the session bothers you any more"],
            ["You need quiet after work", "You sit in the car for twenty minutes before you can go in"],
            ["You grumble about paperwork", "You've stopped writing real data"],
          ],
        },
        { type: "p", text: "Watch how you talk about the children. When \"he's having a hard time\" becomes \"he's being impossible\", it's often the adult who needs help." },
      ],
    },
    {
      id: "research",
      heading: "What does the research say?",
      blocks: [
        { type: "p", text: "Most studies come from the United States, and many are small, so treat them as a guide. Three are useful:" },
        {
          type: "list",
          items: [
            "A 2021 survey of 826 ABA practitioners found that 72% had medium to high burnout. Those who used self-care and shaped their own work reported less of it.",
            "A 2019 international survey of 92 professionals linked excessive work demands to more burnout and less job satisfaction. Support from supervisors and colleagues seemed to help, but that result wasn't statistically significant.",
            "A 2019 review found only five good studies on why behaviour technicians leave. Both the person and the organisation played a part.",
          ],
        },
        { type: "p", text: "In other words, baths and breathing exercises aren't the whole answer. The job matters too." },
      ],
    },
    {
      id: "you",
      heading: "What can you change this week?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Protect one break a day", body: "Eat, sit down, and leave the room. Ask for cover if you don't have it." },
            { title: "Swap one thing", body: "Trade a task you dread with a colleague who doesn't mind it." },
            { title: "End the day on purpose", body: "Write the last note, put the folder away and do the same small thing every day before you go home." },
            { title: "Debrief hard moments", body: "Ten minutes with someone who understands, the same day." },
            { title: "Look for one good thing in the data", body: "Slow progress is invisible until you open last month's graph." },
          ],
        },
      ],
    },
    {
      id: "employer",
      heading: "What should you ask your employer for?",
      blocks: [
        { type: "p", text: "Be specific, and put it in terms they can act on:" },
        {
          type: "list",
          items: [
            "\"Can we move one of my three high-need sessions to another day?\"",
            "\"I haven't been observed since October. Can we book two dates?\"",
            "\"I need fifteen minutes between sessions for notes.\"",
            "\"Can two of us share this child, so neither of us does five days alone?\"",
          ],
        },
        { type: "p", text: "If nothing changes after a fair try, leaving isn't failure. Another setting may suit you better, and [the guide to work settings](/guides/aba-work-settings) compares them. Give proper notice, and plan the handover for the child's sake." },
        { type: "p", text: "If you feel hopeless, can't sleep for weeks or have thoughts of harming yourself, talk to a doctor now. This goes beyond work stress, and it can be treated." },
      ],
    },
  ],
  faqs: [
    { q: "Is burnout a sign I'm in the wrong job?", a: "Not necessarily. Look at your workload, support and breaks first. If those improve and you still dread every day, it may be time for a different role." },
    { q: "How many hours of ABA a day is too many?", a: "There's no official number. Ask yourself whether you're as patient in the last session as the first. If you never are, the day is too full." },
    { q: "Should I tell my supervisor I'm burnt out?", a: "Yes, if you trust them, and early. Bring one or two requests, not only the feeling. It's easier to help with \"I need a break at eleven\"." },
    { q: "Can burnout affect the child?", a: "Yes. Tired adults prompt too quickly, praise less and miss early signs of distress. Looking after yourself is part of doing the job well." },
  ],
  sources: ["slowiak", "dounavi", "novack"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["getting-the-most-from-aba-supervision", "aba-work-settings", "aba-job-offer-uae-checklist", "aba-ethics-for-therapists"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
