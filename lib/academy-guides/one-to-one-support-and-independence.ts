import type { Guide } from "./types";

// Reducing over-reliance on one-to-one support. EEF Deployment of Teaching
// Assistants (third edition, March 2025), its scaffolding blog (April 2025) and
// the scaffolding framework: self-scaffold, prompt, clue, model, correct.

export const guide: Guide = {
  slug: "one-to-one-support-and-independence",
  category: "Supporting children in class",
  title: "One-to-one support without dependence: how to help a child need you less",
  metaTitle: "One-to-One Support: Help a Child Need You Less",
  description:
    "How an LSA or shadow teacher can support a child one to one without making them dependent: the five levels of help, where to sit, and a plan for stepping back.",
  keywords: ["one to one support SEN", "TA independence scaffolding", "EEF scaffolding framework", "velcro teaching assistant", "how to fade shadow teacher support", "promoting independence LSA"],
  answer:
    "Give the least help first. Wait and watch, then prompt, then give a clue, then show, and only then correct. Sit where you can see the child instead of right beside them, and let them work with the teacher and classmates. Plan which parts of the day you'll step back from, and record what the child does alone.",
  keyFacts: [
    { label: "Order of help", value: "Wait, prompt, clue, model, correct" },
    { label: "Best first move", value: "Wait and watch before you help" },
    { label: "Warning sign", value: "The child looks at you before trying" },
    { label: "Step back first from", value: "The part of the day that's already going well" },
  ],
  sections: [
    {
      id: "five-levels",
      heading: "What are the five levels of help?",
      blocks: [
        { type: "p", text: "The Education Endowment Foundation's framework for teaching assistants runs from the least help to the most. Start at the top and move down only when the child can't go on." },
        {
          type: "table",
          caption: "Levels of help for a child writing a sentence",
          head: ["Level", "What you do", "What it sounds like"],
          rows: [
            ["1. Self-scaffolding", "Watch and give time to think", "Nothing"],
            ["2. Prompting", "Nudge without naming the method", "\"What do you need to do first?\""],
            ["3. Clueing", "Give one small piece of information", "\"What goes at the start of a sentence?\""],
            ["4. Modelling", "Show it, then they do the same step", "\"Watch me write the first word. Your turn.\""],
            ["5. Correcting", "Give the answer. Rarely needed", "\"It needs a capital T.\""],
          ],
        },
        { type: "p", text: "Most of us start at level four or five because it's faster and the lesson is moving. The child finishes the work and learns that the adult knows the answers." },
      ],
    },
    {
      id: "signs",
      heading: "How can you tell a child depends on you too much?",
      blocks: [
        {
          type: "list",
          items: [
            "They look at you after every instruction, before they try.",
            "They stop working when you move away.",
            "Classmates talk to you instead of to them.",
            "The teacher asks you how they're doing, not the child.",
            "Their work is much better on the days you're there.",
          ],
        },
        { type: "p", text: "None of this means you're bad at the job. It usually means the help was never planned to go down." },
      ],
    },
    {
      id: "step-back",
      heading: "How do you step back safely?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Choose one part of the day", body: "Pick a time that's already going well, such as register or art. Agree it with the teacher." },
            { title: "Leave something in your place", body: "A checklist, a timer or a word bank can do part of your job." },
            { title: "Move away in stages", body: "Beside, then behind, then across the table, then the other side of the room." },
            { title: "Tell the child", body: "\"I'm going to help Sara. Do the first two, then put your hand up.\"" },
            { title: "Write down what happened", body: "Record how long they worked alone. If it falls apart twice, go back one stage and try again next week." },
          ],
        },
        { type: "p", text: "Don't step back from anything to do with safety, such as running out of school or a medical need, unless the plan has been changed by the people responsible for it." },
      ],
    },
    {
      id: "teacher-time",
      heading: "How do you make sure the child still gets the teacher?",
      blocks: [
        { type: "p", text: "The EEF's advice is that pupils who struggle most should spend at least as much time with the teacher as others do. Try swapping: you watch the rest of the table while the teacher works with your child for ten minutes. It's good for the child, and the teacher sees for themselves what's hard." },
        { type: "p", text: "[Prompting and prompt fading](/guides/prompting-and-prompt-fading) goes further into reducing help for a single skill." },
      ],
    },
  ],
  faqs: [
    { q: "Will I lose my job if the child becomes independent?", a: "It's a fair worry. Ask your employer what happens next, before it happens. An LSA who can show a child needed less support has the best reference there is." },
    { q: "How long should I wait before helping?", a: "Longer than feels comfortable. Counting to ten in your head is a good habit. Some children need more time to process what was said, so ask what the plan suggests." },
    { q: "What if the parents want me next to the child all day?", a: "Let the teacher or head of inclusion explain. It helps to show what the child did alone this week, so stepping back looks like progress and not neglect." },
    { q: "Is it wrong to sit beside the child?", a: "No, when they need it. The problem is sitting there out of habit. Ask yourself at each task whether you need to be this close." },
  ],
  sources: ["eefTa", "eefScaffolding", "eefFramework"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["prompting-and-prompt-fading", "working-with-the-class-teacher", "adapting-classwork", "lsa-daily-routine"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
