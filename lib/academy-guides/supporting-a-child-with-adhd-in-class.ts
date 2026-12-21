import type { Guide } from "./types";

// ADHD in class. CDC, "ADHD in the Classroom" (updated 21 October 2026).

export const guide: Guide = {
  slug: "supporting-a-child-with-adhd-in-class",
  category: "Supporting children in class",
  title: "How to support a child with ADHD in class: strategies for LSAs",
  metaTitle: "Supporting a Child with ADHD in Class: LSA Strategies",
  description:
    "What helps a child with ADHD start work, stay with it and finish: short tasks, quick feedback, movement breaks and organisation, based on CDC classroom advice.",
  keywords: ["ADHD classroom strategies", "supporting ADHD child in class", "teaching assistant ADHD strategies", "ADHD LSA support", "movement breaks ADHD", "daily report card ADHD"],
  answer:
    "Give one short task at a time, check they've understood it, and tell them quickly what they did well. Build in movement breaks before they're needed, warn them about changes, and keep materials organised for them until they can do it alone. ADHD affects attention, impulses and activity level, so \"try harder\" doesn't help, and clear structure does.",
  keyFacts: [
    { label: "Feedback", value: "Immediate, specific and mostly positive" },
    { label: "Tasks", value: "Short and clear, with a visible end" },
    { label: "Movement", value: "Planned breaks, not earned ones" },
    { label: "Evidence", value: "The CDC says behavioural classroom management and organisational training have been shown to help" },
  ],
  sections: [
    {
      id: "lesson",
      heading: "What helps at each stage of a lesson?",
      blocks: [
        {
          type: "table",
          caption: "From the start of a task to the end",
          head: ["Stage", "What goes wrong", "What to do"],
          rows: [
            ["Listening", "Misses the second half of the instruction", "Ask them to tell you the first step"],
            ["Starting", "Everything else is more interesting", "Do the first one together, then set a two-minute timer"],
            ["Keeping going", "Stops after three questions", "Cover the rest, and tick each part as it's done"],
            ["Checking", "Rushes to be finished", "Give one thing to check, such as capital letters"],
            ["Finishing", "The work never reaches the tray", "Walk with them to hand it in, until it's a habit"],
          ],
        },
      ],
    },
    {
      id: "feedback",
      heading: "What kind of feedback works?",
      blocks: [
        { type: "p", text: "Fast and specific. \"You started straight away\" at the moment it happens is worth more than a sticker on Thursday. Many children with ADHD hear their name mostly when something's wrong, so notice how often you say it for a good reason." },
        { type: "p", text: "The CDC notes some evidence for clear expectations, immediate positive feedback and a daily report card shared with parents. A daily card can be very simple: three goals, such as \"started within two minutes\", and a tick for each lesson. The teacher should set it up and agree it with the family. [Token boards](/guides/token-economy) work on the same idea." },
      ],
    },
    {
      id: "breaks",
      heading: "How should you use movement breaks?",
      blocks: [
        { type: "p", text: "Before the child runs out of attention, not after. Paying attention takes extra effort for them, and it's tiring. If ten minutes is their limit, plan something at eight." },
        {
          type: "list",
          items: [
            "Take a message to the office.",
            "Hand out the books, or wipe the board.",
            "Do ten wall pushes in the corridor.",
            "Work standing up at the side table.",
          ],
        },
        { type: "p", text: "Don't take away playtime because work isn't finished. It removes the break that makes the next lesson possible." },
      ],
    },
    {
      id: "organisation",
      heading: "How do you help with organisation?",
      blocks: [
        { type: "p", text: "Cut down the number of things to keep track of. One folder for homework, one pencil on the desk, one list taped inside the bag. Do it with the child at the same time each day, then watch while they do it, then only check. That's teaching. Packing the bag yourself is faster, and teaches nothing." },
      ],
    },
  ],
  faqs: [
    { q: "Do fidget toys help children with ADHD?", a: "They help some children and distract others. Try one for a week, and look at the work and not just the hands. If it becomes a toy, swap it for something quieter." },
    { q: "Where should a child with ADHD sit?", a: "Usually near the teacher, away from the door and the window, beside a calm classmate. Ask the child too. Some work better standing or at the back, where they can move." },
    { q: "Why can he concentrate on Lego but not on maths?", a: "Many children with ADHD get deeply absorbed in things that interest them. It isn't proof that they're being lazy with maths. It's a clue about how to make the start of maths more interesting." },
    { q: "Should an LSA talk about medication?", a: "No. That's for the family and their doctor. You can help by recording what you see at different times of day, if the school asks you to." },
  ],
  sources: ["cdcAdhd"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["token-economy", "adapting-classwork", "antecedent-strategies", "reinforcement-in-aba"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
