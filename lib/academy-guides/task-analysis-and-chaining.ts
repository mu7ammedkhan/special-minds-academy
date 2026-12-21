import type { Guide } from "./types";

// Definition of task analysis and forward/backward chaining: NCAEP 2020, p.127.

export const guide: Guide = {
  slug: "task-analysis-and-chaining",
  category: "Teaching skills",
  title: "Task analysis and chaining: teaching a routine one step at a time",
  metaTitle: "Task Analysis and Chaining in ABA, With Examples",
  description:
    "How to break a routine into steps and teach it with forward, backward or total task chaining, with a hand-washing task analysis and scoring example.",
  keywords: ["task analysis ABA", "forward chaining", "backward chaining", "total task chaining", "task analysis example", "chaining in ABA", "teaching daily living skills"],
  answer:
    "A task analysis is a list of the small steps that make up a routine, such as washing hands. Chaining is how you teach the list. In forward chaining the learner masters the first step, then the next. In backward chaining they master the last step first. In total task chaining they practise every step each time, with help where they need it.",
  keyFacts: [
    { label: "Use it for", value: "Routines with several steps: dressing, hand washing, packing a bag" },
    { label: "Forward chaining", value: "Teach step 1 first" },
    { label: "Backward chaining", value: "Teach the last step first, so the learner always finishes the job" },
    { label: "Total task", value: "Practise all the steps every time" },
    { label: "Evidence", value: "Task analysis is one of 28 evidence-based practices in the 2020 NCAEP autism review" },
  ],
  sections: [
    {
      id: "write-one",
      heading: "How do you write a task analysis?",
      blocks: [
        { type: "p", text: "Do the task yourself, slowly, and write down each thing your hands do. Then watch someone else do it, because you'll have skipped steps you no longer notice." },
        {
          type: "list",
          ordered: true,
          items: ["Turn on the tap", "Wet both hands", "Press the soap once", "Rub palms together", "Rub the backs of the hands", "Rinse until the soap is gone", "Turn off the tap", "Dry both hands", "Put the towel back"],
        },
        { type: "p", text: "Nine steps might suit one child, while another needs \"press the soap\" split into three. The right size is whatever this learner can do with a little help. Check it at the sink they'll use: a sensor tap has no step 1." },
      ],
    },
    {
      id: "which-chain",
      heading: "Forward, backward or total task: which should you use?",
      blocks: [
        {
          type: "table",
          caption: "Three ways to teach the same nine steps",
          head: ["Method", "On day one", "Choose it when"],
          rows: [
            ["Forward chaining", "She turns on the tap alone. You help with steps 2 to 9", "The first steps are easy for her"],
            ["Backward chaining", "You help with steps 1 to 8. She puts the towel back alone", "Finishing is motivating, or she gives up easily"],
            ["Total task", "She tries all nine, and you help only where she's stuck", "She can already do several steps"],
          ],
        },
        { type: "p", text: "Backward chaining works well for dressing. Pull the trousers up to the knees, let him do the last pull, and he ends every attempt with the job done." },
      ],
    },
    {
      id: "scoring",
      heading: "How do you score it?",
      blocks: [
        { type: "p", text: "Mark each step as independent or prompted, then work out the percentage done independently. If she does 6 of 9 steps alone, that's 67% (6 ÷ 9). Also write which steps needed help. Two learners can both score 67% and need completely different teaching." },
        { type: "p", text: "Look for the step that never moves. If \"rub the backs of the hands\" has been prompted for two weeks, that step may be too big, or your prompt may not be fading. [Prompting and prompt fading](/guides/prompting-and-prompt-fading) can help." },
      ],
    },
    {
      id: "common-problems",
      heading: "What goes wrong with chaining?",
      blocks: [
        {
          type: "list",
          items: [
            "Talking through every step. The learner then waits for your voice. Use a gesture or a picture instead.",
            "Teaching at the wrong time. Teach hand washing before lunch, when hands need washing.",
            "Every adult doing it differently. Put the list on the wall, and ask home and school to use the same one.",
            "Stopping at 100% with you there. The routine is learned when it happens without you in the room.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "What is the difference between task analysis and chaining?", a: "Task analysis is the list of steps. Chaining is the method you use to teach them." },
    { q: "What is an example of backward chaining?", a: "Making a sandwich: you do everything except the last cut, and the learner does that. Once it's easy, they do the last two steps, and so on back to the beginning." },
    { q: "How many steps should a task analysis have?", a: "As many as the learner needs. Start with natural steps, and split any that stay difficult." },
    { q: "Is chaining the same as shaping?", a: "No. Chaining links several different steps into one routine. Shaping improves a single behaviour bit by bit, such as from a sound to a clear word." },
  ],
  sources: ["ncaep", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["shaping-in-aba", "prompting-and-prompt-fading", "visual-supports", "generalisation-and-maintenance"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
