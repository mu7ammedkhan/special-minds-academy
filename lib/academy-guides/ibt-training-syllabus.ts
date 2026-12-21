import type { Guide } from "./types";

// What the 40 hours cover, topic by topic: section 13 of IBAO's IBT Handbook,
// version 5. The "what you can do afterwards" column is ours.

export const guide: Guide = {
  slug: "ibt-training-syllabus",
  category: "IBT",
  title: "40-hour ABA training: what you learn on an IBT course",
  metaTitle: "40-Hour ABA Training: What an IBT Course Covers",
  description:
    "Every topic in the 40-hour IBT training, from autism and reinforcement to data, discrete trials and ethics, with what each part prepares you to do at work.",
  keywords: ["40 hour ABA training", "40 hour IBT training", "IBT syllabus", "ABA course content", "40 hour ABA course UAE", "IBT training content", "ABA training topics"],
  answer:
    "A 40-hour IBT course teaches the skills to deliver ABA programmes under a supervisor. IBAO sets seven sections: disabilities, behavioural basics, data collection, helping with assessments, teaching skills, challenging behaviours and professionalism. You learn how behaviour works, how to teach in small steps, how to record what happens and how to work ethically with families. It usually takes 2 to 10 weeks.",
  keyFacts: [
    { label: "Length", value: "At least 40 hours, usually over 2 to 10 weeks" },
    { label: "Sections", value: "Seven, set by IBAO" },
    { label: "Entry", value: "High school diploma or regional equivalent" },
    { label: "Leads to", value: "The IBT credential, after 300 supervised hours and IBAO's exam" },
    { label: "Our course", value: "Online, live or recorded, AED 1,499" },
  ],
  sections: [
    {
      id: "seven-sections",
      heading: "What does a 40-hour IBT course cover?",
      blocks: [
        { type: "p", text: "IBAO publishes the full topic list, and an IBT course has to cover all of it. This is what each section includes, and what it prepares you to do." },
        {
          type: "table",
          caption: "IBAO's seven IBT sections and what they prepare you for",
          head: ["Section", "Topics", "What you can do afterwards"],
          rows: [
            ["1. Disabilities", "Autism, intellectual disabilities, Down syndrome, ADHD", "Understand why two children with the same diagnosis can need very different support"],
            ["2. Behavioural basics", "Increasing and decreasing behaviour, extinction, motivation, schedules of reinforcement, tokens", "Explain why a behaviour keeps happening"],
            ["3. Data collection", "Frequency, duration, latency, interval recording, permanent products, graphing", "Record behaviour so an analyst can make decisions from it"],
            ["4. Assistance in assessment", "Preference assessments, functional behaviour assessment, skills assessments such as the ABLLS and VB-MAPP", "Help a supervisor gather assessment information"],
            ["5. Teaching skills", "Discrete trials, natural environment teaching, verbal behaviour, task analysis, prompting, generalisation, maintenance", "Run a teaching programme step by step"],
            ["6. Challenging behaviours", "Functions of behaviour, changing what comes before, differential reinforcement, functional communication training, extinction in practice", "Follow a behaviour plan calmly and consistently"],
            ["7. Professionalism", "Ethics, your role and its limits, confidentiality, working with supervisors and families, reporting concerns", "Work safely, and know when to stop and ask"],
          ],
        },
      ],
    },
    {
      id: "hardest-parts",
      heading: "Which parts do people find hardest?",
      blocks: [
        { type: "p", text: "Usually the vocabulary, because everyday words mean something exact in ABA. \"Negative\" doesn't mean bad, and \"punishment\" isn't about being strict. Three places are worth extra time:" },
        {
          type: "list",
          items: [
            "Reinforcement. Negative reinforcement increases a behaviour by taking something away. Our [reinforcement guide](/guides/reinforcement-in-aba) works through it with examples.",
            "Interval recording. Partial and whole interval look alike on a data sheet and give very different answers. See [data collection methods](/guides/aba-data-collection-methods).",
            "Function. The same behaviour can happen for four different reasons, and the wrong guess can make it worse. See [functions of behaviour](/guides/functions-of-behaviour).",
          ],
        },
        { type: "p", text: "Keep the [ABA glossary](/glossary) open while you study." },
      ],
    },
    {
      id: "is-it-enough",
      heading: "Is a 40-hour course enough to work as an ABA therapist?",
      blocks: [
        { type: "p", text: "It's the start, not the whole thing. The course gives you the knowledge. The IBT credential also needs 300 hours of supervised practice, two skills tests, 4 hours of continuing education and IBAO's exam. Some employers take on people who are partway through, and others ask for the credential or a degree." },
        { type: "p", text: "Certain roles in the UAE also need a professional licence, which is separate from any course. [Do ABA therapists need a licence in the UAE?](/guides/aba-therapist-licence-uae) explains who asks for what." },
      ],
    },
    {
      id: "choosing",
      heading: "How do you check that a 40-hour course is a good one?",
      blocks: [
        { type: "p", text: "Put its syllabus next to IBAO's list. If a section is missing, you'd have to find it somewhere else and prove you covered it. Then ask who teaches it, whether you can ask questions, and what the certificate shows. IBAO wants proof of the topics, the length and the completion date." },
        { type: "p", text: "Check the credential too. A 40-hour course built for the RBT follows the BACB's outline, and QABA's ABAT has its own ethics and autism hours. [IBT vs ABAT vs RBT](/guides/ibt-vs-abat-vs-rbt) compares them, and [how to choose an ABA course](/guides/aba-training-in-dubai) lists what to ask before you pay." },
      ],
    },
  ],
  faqs: [
    { q: "How long does 40-hour ABA training take?", a: "IBAO says 2 to 10 weeks is typical, and that it could be done in as little as one. At 5 hours a week it takes 8 weeks." },
    { q: "Can I do the 40-hour ABA training online?", a: "Yes. IBAO accepts training from one or several providers as long as your certificates show the topics, the length and the date. Our IBT course is online, live or recorded." },
    { q: "Do I need a background in psychology?", a: "No. IBAO asks for a high school diploma or regional equivalent. Experience with children helps, and so does being comfortable following a plan someone else has written." },
    { q: "Do I get a certificate after the 40 hours?", a: "You get a certificate of completion from your course provider. The IBT credential itself comes from IBAO, after the practice hours, skills tests and exam." },
    { q: "Is the 40-hour course useful for parents and teachers?", a: "Yes, even without the credential. The sections on reinforcement, prompting and functions of behaviour apply at home and in class. It doesn't replace a plan written by a behaviour analyst for a particular child." },
  ],
  sources: ["ibaoIbtHandbook", "ibaoIbt", "qabaAbat"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["what-is-ibt", "ibt-exam", "ibt-supervised-practice-hours", "aba-training-in-dubai"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
