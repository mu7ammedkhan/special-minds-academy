import type { Guide } from "./types";

// ABAT exam. QABA's ABAT requirements page (format, cut score, retakes) and its
// ABAT Competency Standards, January 2023 (domains A to G). QABA's page gives no
// weighting per domain that we could confirm, so none is quoted.

export const guide: Guide = {
  slug: "abat-exam",
  category: "ABAT",
  title: "The ABAT exam: topics, pass mark, retakes and how to prepare",
  metaTitle: "ABAT Exam: Topics, Pass Mark and How to Prepare",
  description:
    "QABA's ABAT exam explained: 125 questions in 2 hours, a 72% pass mark, the seven topic areas, the retake rules, a four-week study plan and practice questions.",
  keywords: ["ABAT exam", "ABAT exam questions", "ABAT pass mark", "ABAT study guide", "QABA exam", "ABAT exam retake", "ABAT competency standards"],
  answer:
    "The ABAT exam has 125 questions and lasts 2 hours. 100 questions count toward your score and 25 are unscored trial questions, which aren't marked as such. You need 72% to pass. It covers seven areas, from autism knowledge and ethics to teaching skills, behaviour reduction and data. If you fail, you can book a second attempt immediately.",
  keyFacts: [
    { label: "Questions", value: "125: 100 scored and 25 unscored" },
    { label: "Time", value: "2 hours" },
    { label: "Pass mark", value: "72%" },
    { label: "Topic areas", value: "7, in QABA's Competency Standards" },
    { label: "Retakes", value: "Second attempt at once, then 7 days between attempts, up to 8 a year" },
  ],
  sections: [
    {
      id: "topics",
      heading: "What topics are on the ABAT exam?",
      blocks: [
        { type: "p", text: "QABA publishes the list in its ABAT Competency Standards. We read the January 2023 edition, so check for a newer one before you revise." },
        {
          type: "table",
          caption: "The seven areas, and what to revise in each",
          head: ["Area", "Examples from the list"],
          rows: [
            ["A. Autism core knowledge", "Main characteristics, early signs, conditions that often occur with autism, key vocabulary"],
            ["B. Legal, ethical and professional", "Your role and its limits, QABA's code, confidentiality and reporting"],
            ["C. Core principles of ABA", "The three-part contingency, reinforcement and punishment, schedules, motivating operations, verbal behaviour"],
            ["D. Antecedent interventions", "Premack principle, behavioural momentum, priming, visual supports, social stories"],
            ["E. Skill acquisition", "Task analysis, prompts and fading, discrete trials, shaping, chaining, natural teaching, generalisation"],
            ["F. Behaviour reduction", "Behaviour plans, the four functions, differential reinforcement, token economies"],
            ["G. Data collection and analysis", "Operational definitions, frequency, duration, latency, interval recording, graphs, agreement between observers"],
          ],
        },
        { type: "p", text: "Section E is the longest list, with 22 items. Section B includes two American terms, HIPAA (a privacy law) and IDEA (an education law). Learn what they mean, even though they don't apply in the UAE." },
      ],
    },
    {
      id: "timing",
      heading: "How should you use the two hours?",
      blocks: [
        { type: "p", text: "You have just under a minute per question (120 minutes ÷ 125). Answer the ones you know first, mark the rest and come back. You won't be told which 25 questions don't count, so treat every one as real." },
        { type: "p", text: "If a disability means you need more time, QABA has an exam accommodations application. Send it in before you book." },
      ],
    },
    {
      id: "study-plan",
      heading: "How can you prepare in four weeks?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Week 1: principles", body: "Areas A and C. Write a one-line definition and your own example for every term. If you can't think of an example, you don't know it yet." },
            { title: "Week 2: teaching", body: "Area E. For each technique, say when you'd use it and when you wouldn't." },
            { title: "Week 3: behaviour and data", body: "Areas D, F and G. Take real moments from your work, and name the function, the measure and the plan." },
            { title: "Week 4: ethics and timed practice", body: "Area B, then two timed sets of questions. Go back to whatever you got wrong." },
          ],
        },
        { type: "p", text: "Our free guides cover most of the list. Start with [functions of behaviour](/guides/functions-of-behaviour), [prompting](/guides/prompting-and-prompt-fading), [verbal operants](/guides/verbal-operants) and [data collection](/guides/aba-data-collection-methods)." },
      ],
    },
    {
      id: "practice",
      heading: "What might an ABAT question look like?",
      blocks: [
        { type: "p", text: "We wrote these for practice. They aren't QABA questions." },
        {
          type: "list",
          ordered: true,
          items: [
            "\"First shoes, then swing.\" Which principle is this? The Premack principle: something he likes doing follows something he doesn't.",
            "Your supervisor's plan isn't working. What should you do? Record the data, keep following the plan and tell your supervisor. Changing a treatment plan is outside an ABAT's role.",
            "You want to know how long it takes a learner to start after an instruction. What do you measure? Latency.",
            "A child stops asking for juice after drinking two cups. What has changed? His motivation. He's had enough, which is called satiation.",
          ],
        },
      ],
    },
    {
      id: "retakes",
      heading: "What happens if you fail the ABAT exam?",
      blocks: [
        { type: "p", text: "You can book a second attempt straight away. A third needs a 7-day wait after the second, and so does each one after that. QABA allows up to 8 attempts within a year of your first. A retake costs extra, and the US$125 certification fee doesn't include it. Before you rebook, go back to the topic list and find your weak areas." },
      ],
    },
  ],
  faqs: [
    { q: "Is the ABAT exam online?", a: "QABA says the exam is proctored by Premier Proctoring. Check QABA's current exam instructions for equipment and ID rules before you book." },
    { q: "Can I take the ABAT exam before finishing fieldwork?", a: "In some cases, QABA says. The credential isn't finalised until all fieldwork requirements are met." },
    { q: "Is the ABAT exam harder than the IBT exam?", a: "They're different. ABAT has 125 questions in 2 hours with a published 72% pass mark. IBT has 75 questions in 2 hours, and IBAO's handbook doesn't publish its pass mark." },
    { q: "Does Special Minds Academy offer an ABAT course?", a: "It isn't open yet. QABA counts ABAT coursework from its approved providers, so check that a provider is approved before you pay anyone." },
  ],
  sources: ["qabaAbat", "qabaAbatTopics", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["abat-training", "ibt-training"],
  relatedGuides: ["abat-requirements", "what-is-abat", "ibt-exam", "ibt-vs-abat-vs-rbt"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
