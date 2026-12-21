import type { Guide } from "./types";

// Preference assessments: Lill, Shriver and Allen (2021) for the methods;
// IBAO's IBT content 4.1. The worked MSWO/paired example is ours.

export const guide: Guide = {
  slug: "preference-assessments",
  category: "Teaching skills",
  title: "Preference assessments: MSWO, paired choice and free operant explained",
  metaTitle: "Preference Assessments in ABA: MSWO, Paired, Free",
  description:
    "How to find out what a learner really wants: running a paired choice, MSWO or free operant preference assessment, scoring it, and choosing between them.",
  keywords: ["preference assessment ABA", "MSWO preference assessment", "paired choice preference assessment", "free operant preference assessment", "how to run a preference assessment", "finding reinforcers"],
  answer:
    "A preference assessment is a quick, structured way to find out what a learner likes most, so you can use it as a reward. In paired choice you offer two items at a time. In MSWO you offer several and remove each one as it's chosen. In free operant you put everything out and time what they play with. The result is a good guess, not proof, that something will work as a reinforcer.",
  keyFacts: [
    { label: "Paired choice", value: "Two at a time. Clear ranking, but slower" },
    { label: "MSWO", value: "A row of items. Ranking in a few minutes" },
    { label: "Free operant", value: "Free play, timed. Nothing is taken away" },
    { label: "How often", value: "Whenever interest drops, and briefly at the start of a session" },
    { label: "Your role", value: "Therapists run them. Your supervisor picks the method" },
  ],
  sections: [
    {
      id: "why",
      heading: "Why not just ask the parents?",
      blocks: [
        { type: "p", text: "Do ask them. It's the best way to choose which items to test. But what someone loved in June may bore them in December, and adults tend to list what they'd like the child to like. Five minutes of offering real choices settles it." },
      ],
    },
    {
      id: "methods",
      heading: "How do you run each type?",
      blocks: [
        {
          type: "table",
          caption: "Three common preference assessments",
          head: ["Method", "What you do", "What you record", "Watch for"],
          rows: [
            ["Paired choice", "Hold up two items, \"Pick one\", give a short turn, then the next pair, until every item has met every other", "Which one was chosen", "Always choosing the same side"],
            ["MSWO", "Set out 5 or so items. He picks one and has a short turn. Remove it, shuffle the rest and offer again", "The order they were chosen in", "Choosing by position, or upset when items go"],
            ["Free operant", "Put everything out for about 5 minutes and don't interfere", "Seconds spent with each item", "One favourite hiding the rest"],
          ],
        },
        { type: "p", text: "MSWO stands for multiple stimulus without replacement: many items, and the chosen one doesn't go back." },
      ],
    },
    {
      id: "score",
      heading: "How do you score a paired choice assessment?",
      blocks: [
        { type: "p", text: "Count how often each item was picked, out of how often it was offered. With four items there are six pairs, and each item appears three times:" },
        {
          type: "table",
          caption: "Example results for four items",
          head: ["Item", "Picked", "Score"],
          rows: [
            ["Bubbles", "3 of 3", "100%"],
            ["Car", "2 of 3", "67%"],
            ["Putty", "1 of 3", "33%"],
            ["Book", "0 of 3", "0%"],
          ],
        },
        { type: "p", text: "Save the bubbles for the hardest work and use the car for easier tasks. A book that scored 0% may still be loved at bedtime. It just lost to bubbles today." },
      ],
    },
    {
      id: "which",
      heading: "Which method should you choose?",
      blocks: [
        {
          type: "list",
          items: [
            "He can scan a row and pick: MSWO is quick and gives you a ranking.",
            "A row is too much, or he always takes the left one: paired choice, swapping sides each time.",
            "Losing an item leads to distress or aggression: free operant, because nothing is removed.",
            "He can't see the items well: offer one at a time, and note how he responds to each.",
          ],
        },
        { type: "p", text: "Don't mix food and toys in the same assessment without a reason, as food often wins and hides everything else. And check allergies first." },
        { type: "p", text: "Then test it for real. If the behaviour you reward goes up, you've found a [reinforcer](/guides/reinforcement-in-aba)." },
      ],
    },
  ],
  faqs: [
    { q: "What does MSWO stand for?", a: "Multiple stimulus without replacement. You show several items, and each one is removed after it's chosen, which gives you an order of preference." },
    { q: "What is the difference between a preference and a reinforcer?", a: "A preference is something the learner chooses. A reinforcer is something that makes a behaviour happen more. Preferred items are good candidates, but only the data shows whether they work." },
    { q: "How often should you do a preference assessment?", a: "Do a fuller one when you start or when things go flat, and a quick \"this or this?\" at the start of each session." },
    { q: "Can activities be used instead of objects?", a: "Yes. Use photos of the activities, such as swinging or tickles, if the learner understands photos. Give a short turn of the chosen one each time." },
  ],
  sources: ["spads", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["reinforcement-in-aba", "token-economy", "pairing-and-rapport", "motivating-operations"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
