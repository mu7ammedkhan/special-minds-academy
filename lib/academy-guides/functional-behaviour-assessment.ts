import type { Guide } from "./types";

// FBA: NCAEP 2020, pp.28 and 87; indirect and direct measures from IBAO's IBT
// content, 4.2. ABC note-taking itself is covered in functions-of-behaviour.

export const guide: Guide = {
  slug: "functional-behaviour-assessment",
  category: "Behaviour, data and practice",
  title: "Functional behaviour assessment (FBA): the process, and your part in it",
  metaTitle: "Functional Behaviour Assessment (FBA): The Process",
  description:
    "What a functional behaviour assessment is, who leads it, its steps from interview to plan, how it differs from a functional analysis, and what therapists do.",
  keywords: ["functional behaviour assessment", "FBA ABA", "functional behavior assessment steps", "FBA vs functional analysis", "FBA in schools", "who conducts an FBA", "FBA example"],
  answer:
    "A functional behaviour assessment (FBA) is the process of working out why a challenging behaviour happens, so the plan fits the reason. A behaviour analyst leads it. The team describes the behaviour, gathers information from interviews and observation, looks for what comes before and after, forms a best guess about the function and tests it. Therapists and LSAs supply much of the information.",
  keyFacts: [
    { label: "Purpose", value: "To find the reason, not to label the child" },
    { label: "Led by", value: "A behaviour analyst" },
    { label: "Therapist's part", value: "Observe, take ABC data, answer questions honestly" },
    { label: "Result", value: "A best guess about the function, then a behaviour plan" },
    { label: "Evidence", value: "One of 28 evidence-based practices in the 2020 NCAEP autism review" },
  ],
  sections: [
    {
      id: "steps",
      heading: "What are the steps of an FBA?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Describe the behaviour", body: "In words anyone could count: \"bites his own hand hard enough to leave a mark\", not \"self-harms\"." },
            { title: "Ask the people who know him", body: "Interviews and rating scales with parents, teachers and therapists: when, where, with whom, since when." },
            { title: "Watch it happen", body: "Direct observation and ABC notes across several days, including the times it doesn't happen." },
            { title: "Look for the pattern", body: "Which situations come up again and again, and what does he get or get away from?" },
            { title: "Write a best guess", body: "\"When asked to write, Yusuf bites his hand, and the writing is taken away.\"" },
            { title: "Test it and plan", body: "The analyst checks the idea, then builds a plan around it." },
          ],
        },
      ],
    },
    {
      id: "types",
      heading: "What information goes into an FBA?",
      blocks: [
        {
          type: "table",
          caption: "Indirect and direct information",
          head: ["", "Examples", "Good for", "Weak point"],
          rows: [
            ["Indirect", "Interviews, rating scales", "Quick, covers months and places you can't see", "Relies on memory and opinion"],
            ["Direct", "Narrative notes, ABC data, a scatterplot of times", "What really happened", "Takes time, and people act differently when watched"],
          ],
        },
        { type: "p", text: "A scatterplot is a grid of times and days where you mark each incident. If the marks cluster at 11:15, look at what happens at 11:15." },
      ],
    },
    {
      id: "fba-vs-fa",
      heading: "What's the difference between an FBA and a functional analysis?",
      blocks: [
        { type: "p", text: "The FBA is the whole process. A functional analysis is one way of testing the best guess, in which an analyst sets up short, controlled situations, such as attention, escape and play, and compares them. Because it can bring out the behaviour on purpose, it needs a trained analyst, consent and safety planning. Therapists only help under direct supervision." },
      ],
    },
    {
      id: "your-part",
      heading: "What's your job during an FBA?",
      blocks: [
        {
          type: "list",
          items: [
            "Say what you saw, not what you think it means. \"He looked at me, then threw it\" is useful. \"He did it to wind me up\" isn't.",
            "Admit what you do. If you usually give him a break when he shouts, say so. It may be the most important fact in the assessment.",
            "Keep things normal. Don't change your approach during the assessment unless you're told to.",
            "Mention health. New behaviour, poor sleep, eating changes or signs of pain go to your supervisor straight away.",
          ],
        },
        { type: "p", text: "For how to take the notes, see [functions of behaviour](/guides/functions-of-behaviour). For what happens next, see [behaviour intervention plans](/guides/behaviour-intervention-plan)." },
      ],
    },
  ],
  faqs: [
    { q: "How long does a functional behaviour assessment take?", a: "It depends on how often the behaviour happens and how clear the pattern is. The analyst needs enough examples to trust the pattern, so rare behaviours take longer." },
    { q: "Who can carry out an FBA?", a: "A behaviour analyst, or another professional trained and qualified to do it. IBTs, RBTs and LSAs help to collect information." },
    { q: "Does a child need a diagnosis to have an FBA?", a: "An FBA looks at behaviour, not diagnosis, so the method doesn't depend on one. A school or insurer may have its own rules." },
    { q: "Do parents have to agree to an FBA?", a: "IBAO's ethical guidelines ask for written informed consent for behavioural assessment. Ask your school about its own process too." },
  ],
  sources: ["ncaep", "ibaoIbtHandbook", "ibaoEthics"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["functions-of-behaviour", "behaviour-intervention-plan", "functional-communication-training", "aba-data-collection-methods"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
