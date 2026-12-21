import type { Guide } from "./types";

// Adapting classwork. EEF five-a-day (June 2024 blog) and scaffolding (April
// 2025 blog).

export const guide: Guide = {
  slug: "adapting-classwork",
  category: "Supporting children in class",
  title: "How to adapt classwork for a child with additional needs, with examples",
  metaTitle: "How to Adapt Classwork for SEN Pupils: Examples",
  description:
    "Quick ways to adapt a worksheet, a writing task or a maths page so a child with additional needs can join in, without giving them easier work than they need.",
  keywords: ["how to adapt work for SEN pupils", "adapting worksheets for special needs", "scaffolding examples classroom", "adaptive teaching examples", "differentiation for autism classroom", "modified worksheets"],
  answer:
    "Keep the learning goal the same and change how the child gets there. Find out what's blocking them: reading, writing, attention, language or the amount on the page. Then change that one thing, for example by covering half the page, adding a word bank or letting them answer aloud. Remove the support when they no longer need it.",
  keyFacts: [
    { label: "Keep", value: "The same learning goal, wherever possible" },
    { label: "Change", value: "The amount, the way in, or the way of answering" },
    { label: "Fastest fix", value: "Fold the page, so only one part shows" },
    { label: "Check with", value: "The teacher, before you change what's being learned" },
  ],
  sections: [
    {
      id: "find-block",
      heading: "How do you work out what to change?",
      blocks: [
        { type: "p", text: "Ask what the lesson is really testing. If it's science, handwriting shouldn't stop a child showing what they know." },
        {
          type: "table",
          caption: "Match the change to the difficulty",
          head: ["What's in the way", "What you see", "A quick change"],
          rows: [
            ["Too much on the page", "Freezes, or rushes and guesses", "Fold it, or cut it into strips"],
            ["Reading", "Good answers aloud, blanks on paper", "Read the question to them"],
            ["Writing", "One line after twenty minutes", "Let them say it, type it, or match cut-up answers"],
            ["Starting", "Sharpens the pencil for ten minutes", "Do the first one together, or give a sentence starter"],
            ["Remembering steps", "Asks \"what now?\" after each part", "Number the steps on a sticky note"],
            ["Language", "Copies classmates", "Add pictures to the key words before the lesson"],
          ],
        },
      ],
    },
    {
      id: "example",
      heading: "What does an adapted task look like?",
      blocks: [
        { type: "p", text: "The class is writing a paragraph about why plants need light. Three children need something different:" },
        {
          type: "list",
          items: [
            "Lina has ideas but can't organise them. She gets three boxes: what plants need, what light does, what happens in the dark.",
            "Yousef struggles to write. He says his sentences, you write them, and he copies the best one.",
            "Hana is new to English. She labels a diagram using five words you practised with her yesterday.",
          ],
        },
        { type: "p", text: "All three are learning about plants and light. Colouring in a picture of a flower would keep them quiet and teach them nothing about it." },
      ],
    },
    {
      id: "evidence",
      heading: "What does the evidence say helps?",
      blocks: [
        { type: "p", text: "The Education Endowment Foundation suggests five approaches for pupils with special educational needs in ordinary classrooms. None of them needs special equipment:" },
        {
          type: "list",
          items: [
            "Explicit instruction: show it, do it together, then let them try.",
            "Thinking strategies: help them plan, check and remember.",
            "Scaffolding: temporary support, such as a writing frame, that you take away later.",
            "Flexible grouping: small groups for one need, for a short time.",
            "Technology: text read aloud, typing or recording an answer.",
          ],
        },
      ],
    },
    {
      id: "take-away",
      heading: "When should you remove the support?",
      blocks: [
        { type: "p", text: "As soon as it stops being needed. Take a word off the word bank, or give two sentence starters instead of four. Too much help makes work too easy, and a child can come to rely on it. [One-to-one support without dependence](/guides/one-to-one-support-and-independence) explains how to step down." },
        { type: "p", text: "If a child needs a different goal, not just a different route, that's a decision for the teacher and the inclusion team. It belongs in [the learning plan](/guides/how-to-read-an-iep)." },
        { type: "p", text: "For ideas that fit a particular need, see the guides on [ADHD](/guides/supporting-a-child-with-adhd-in-class), [dyslexia](/guides/supporting-a-child-with-dyslexia) and [Down syndrome](/guides/supporting-a-child-with-down-syndrome)." },
      ],
    },
  ],
  faqs: [
    { q: "What's the difference between an accommodation and a modification?", a: "An accommodation changes how a child learns or answers, such as extra time or a reader. A modification changes what they're expected to learn. Modifications need the teacher's and the inclusion team's agreement." },
    { q: "Is it fair to give one child different work?", a: "Fair means everyone gets what they need to learn. Most classmates accept it quickly when it's done quietly and nobody makes a speech about it." },
    { q: "How do I adapt work with no notice?", a: "Fold the page, read the question aloud, do the first one together, and accept a spoken answer. Those four take seconds and cover most lessons." },
    { q: "Can I give the child less homework?", a: "Raise it with the teacher, who decides. Bring facts, such as \"it took two hours and he finished half\", so they can set something sensible." },
  ],
  sources: ["eefFiveADay", "eefScaffolding"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["one-to-one-support-and-independence", "how-to-read-an-iep", "supporting-a-child-with-dyslexia", "visual-supports"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
