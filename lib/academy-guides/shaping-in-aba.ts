import type { Guide } from "./types";

// Shaping. No figures; the method is described from general ABA practice, and
// reinforcement is defined as in NCAEP 2020, p.112.

export const guide: Guide = {
  slug: "shaping-in-aba",
  category: "Teaching skills",
  title: "Shaping in ABA: building a new behaviour from small attempts",
  metaTitle: "Shaping in ABA: Definition, Steps and Examples",
  description:
    "What shaping means in ABA, how to choose the first step and when to raise the bar, with worked examples for speech, sitting in circle time and handwriting.",
  keywords: ["shaping in ABA", "shaping behaviour examples", "successive approximations", "shaping vs chaining", "how to shape a behaviour", "differential reinforcement shaping"],
  answer:
    "Shaping means reinforcing closer and closer attempts at a behaviour until the learner can do the whole thing. You start with something they already do, reinforce it, then ask for slightly more before you reinforce again. It's how a child might go from \"b\" to \"ba\" to \"ball\". Use it when the behaviour doesn't exist yet, so there's nothing complete to reinforce.",
  keyFacts: [
    { label: "Best for", value: "One behaviour that needs to grow: a word, a longer sit, a neater letter" },
    { label: "Start with", value: "Something the learner does now, however rough" },
    { label: "Move on when", value: "The current step is steady, not after one good try" },
    { label: "If it falls apart", value: "Go back one step" },
    { label: "Not the same as", value: "Chaining, which links several steps" },
  ],
  sections: [
    {
      id: "how-it-works",
      heading: "How does shaping work?",
      blocks: [
        { type: "p", text: "You reinforce the best the learner can do today and stop reinforcing yesterday's version. Each step is close enough to reach, so they keep succeeding while the behaviour changes." },
        {
          type: "table",
          caption: "Three shaping plans",
          head: ["Goal", "Starts at", "Steps along the way"],
          rows: [
            ["Says \"ball\"", "Any sound while looking at the ball", "\"b\" → \"ba\" → \"baw\" → \"ball\""],
            ["Sits through a 10-minute circle time", "Sits for 1 minute at the edge", "2 minutes → 4 → 6, moving a little closer → 10 in the circle"],
            ["Writes his name on the line", "Makes marks on paper", "Lines → first letter → all the letters → letters on the line"],
          ],
        },
      ],
    },
    {
      id: "running-it",
      heading: "How do you run a shaping plan?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Describe the end point", body: "Write what you'd see: \"sits on the carpet, facing the teacher, for 10 minutes\". Without it, you'll drift." },
            { title: "Find the starting point", body: "Watch for a day or two. What's the closest thing he already does?" },
            { title: "Plan the steps, loosely", body: "Four or five is plenty. You'll change them once you see how he does." },
            { title: "Reinforce at once", body: "Seconds matter. A late reward reinforces whatever he did next." },
            { title: "Raise the bar when it's steady", body: "Your supervisor's plan should say when, for example after several good attempts in a row on two different days." },
          ],
        },
        { type: "p", text: "Write down the step you're on. If the morning therapist accepts \"ba\" and the afternoon therapist wants \"ball\", he's being taught two different things." },
      ],
    },
    {
      id: "judgement",
      heading: "How do you know when to move on?",
      blocks: [
        { type: "p", text: "Too slow and he gets stuck, because \"ba\" works perfectly well. Too fast and the reinforcement dries up, so he stops trying. Frustration, wandering off or a sudden drop in attempts usually means the last step was too big." },
        { type: "p", text: "One good attempt isn't a new level. Celebrate it, then see whether it happens again before you expect it every time." },
        { type: "note", title: "Shaping can happen by accident", text: "A child calls out quietly and nobody comes. He shouts, and somebody does. Next week a normal shout is ignored, so he screams. Without meaning to, the adults have shaped screaming. Answer the quiet attempt." },
      ],
    },
    {
      id: "speech",
      heading: "Should you shape speech yourself?",
      blocks: [
        { type: "p", text: "Follow a plan written with a speech and language therapist where there is one. Some speech sounds need a specialist to decide what to accept and in what order, and pushing for clear words can put a child off communicating. A picture, a sign or a device counts as communication too." },
      ],
    },
  ],
  faqs: [
    { q: "What is a successive approximation?", a: "One of the in-between steps in shaping: an attempt that's closer to the goal than the one before it." },
    { q: "What is the difference between shaping and prompting?", a: "Prompting helps the learner do the behaviour now. Shaping accepts what they can do without help and gradually asks for more. Many plans use both." },
    { q: "Can shaping reduce a behaviour?", a: "It can. You might reinforce shorter and shorter delays or quieter and quieter requests, one step at a time." },
    { q: "How long does shaping take?", a: "It varies with the skill and the learner, from a single session to months. The data tells you whether it's moving." },
  ],
  sources: ["ncaep"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["task-analysis-and-chaining", "reinforcement-in-aba", "verbal-operants", "prompting-and-prompt-fading"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
