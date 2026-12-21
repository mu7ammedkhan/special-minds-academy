import type { Guide } from "./types";

// NET. Definition of naturalistic intervention and its evidence: NCAEP 2020,
// pp.29 and 95. The DTT comparison lives in discrete-trial-training; this guide
// is about running NET.

export const guide: Guide = {
  slug: "natural-environment-teaching",
  category: "Teaching skills",
  title: "Natural environment teaching (NET): how to teach through play",
  metaTitle: "Natural Environment Teaching (NET) in ABA: Examples",
  description:
    "How to teach real goals during play, snack and getting dressed: following the child's lead, setting up chances to learn, and still taking useful data.",
  keywords: ["natural environment teaching", "NET ABA", "naturalistic teaching strategies", "incidental teaching", "NET examples ABA", "teaching through play autism", "naturalistic intervention"],
  answer:
    "Natural environment teaching (NET) works on planned goals inside everyday activities such as play, snack time or a walk, using what the child is already interested in. You set up a reason to use the skill, wait, help if needed, and let the activity itself be the reward. It looks like play from outside, but the adult knows exactly which goals they're working on.",
  keyFacts: [
    { label: "Where", value: "Play, meals, dressing, the playground, a shop" },
    { label: "Who leads", value: "The child's interest; the adult brings the goal" },
    { label: "Reward", value: "Built in: ask for the car, get the car" },
    { label: "Evidence", value: "Naturalistic intervention is an evidence-based practice in the 2020 NCAEP review, from 75 studies" },
    { label: "Needs", value: "A goal, a plan and data, or it's just playing" },
  ],
  sections: [
    {
      id: "in-action",
      heading: "What does NET look like?",
      blocks: [
        { type: "p", text: "Layla, 4, loves water. Her goals this month are asking for things, colours and taking turns. Her therapist fills a tub in the garden and keeps the cups in her own lap." },
        {
          type: "table",
          caption: "Ten minutes at the water tub",
          head: ["What happens", "Goal it teaches"],
          rows: [
            ["Layla looks at the cups. The therapist waits. \"Cup!\" She gets one", "Asking"],
            ["\"Blue or yellow?\" \"Yellow.\" She gets the yellow one", "Colours, choosing"],
            ["\"My turn to pour… your turn!\"", "Turn taking"],
            ["The therapist \"forgets\" to add water and tips an empty cup", "Commenting: \"No water!\""],
          ],
        },
        { type: "p", text: "That's four goals and no table. The data sheet is a strip of tape on the therapist's sleeve." },
      ],
    },
    {
      id: "set-it-up",
      heading: "How do you create chances to learn?",
      blocks: [
        { type: "p", text: "Arrange things so the child needs the skill, without making life frustrating." },
        {
          type: "list",
          items: [
            "In sight, out of reach. The favourite truck is on the shelf.",
            "Not quite enough. Two pieces of apple, not the whole plate.",
            "Something missing. Paper, but no crayons.",
            "Something silly. A shoe on your hand.",
            "A pause. Push the swing twice, then hold it and wait.",
          ],
        },
        { type: "p", text: "Two or three set-ups in ten minutes is plenty. If every toy comes with a task, play stops being play." },
      ],
    },
    {
      id: "follow-lead",
      heading: "What does \"following the child's lead\" mean?",
      blocks: [
        { type: "p", text: "Join in with what they've chosen, even if it isn't what you'd planned. If he leaves the farm set to line up pencils, take your colours goal to the pencils. Sit at his level, copy what he does and talk less than feels natural." },
        { type: "p", text: "It doesn't mean having no plan. Know your two or three goals before you start, so you recognise a chance when it comes." },
      ],
    },
    {
      id: "data",
      heading: "How do you take data in NET?",
      blocks: [
        { type: "p", text: "Pick one goal to count and make it easy: tally marks on tape, or a counter in your pocket. Independent attempts in one column, prompted in the other. Note the activity too, because \"asked for 8 things at snack and none at play\" tells your supervisor where to work next." },
        { type: "p", text: "Skills that need many repeats may still be taught at a table first. [Discrete trial training](/guides/discrete-trial-training) compares the two approaches." },
      ],
    },
  ],
  faqs: [
    { q: "Is NET the same as play therapy?", a: "No. NET is a way of teaching set goals through everyday activities. Play therapy is a separate form of therapy with its own training and aims." },
    { q: "What is incidental teaching?", a: "A type of naturalistic teaching where you wait for the child to show interest, ask for a little more, such as a longer phrase, then give them what they wanted." },
    { q: "Can parents and LSAs use NET?", a: "Yes, and they have the most chances to. A supervisor can choose the goals and show you how to respond." },
    { q: "What if the child isn't interested in anything?", a: "Look smaller: a fan, a zip, running, being squeezed in a cushion. Watch without demands for a while and note what they go back to." },
  ],
  sources: ["ncaep", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["discrete-trial-training", "verbal-operants", "generalisation-and-maintenance", "pairing-and-rapport"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
