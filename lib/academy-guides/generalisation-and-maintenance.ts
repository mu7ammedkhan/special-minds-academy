import type { Guide } from "./types";

// Generalisation and maintenance: IBAO's IBT content, 5.8 and 5.9.

export const guide: Guide = {
  slug: "generalisation-and-maintenance",
  category: "Teaching skills",
  title: "Generalisation and maintenance: making skills last outside the session",
  metaTitle: "Generalisation and Maintenance in ABA, Explained",
  description:
    "Why a child can do it with you but not at home, and how to plan for new people, places and materials from day one, with a simple way to check skills last.",
  keywords: ["generalisation ABA", "generalization and maintenance", "stimulus generalization examples", "maintenance ABA", "teaching skills across settings", "why skills don't generalise"],
  answer:
    "Generalisation means using a skill with new people, in new places and with new materials. Maintenance means still having it weeks after the teaching stops. Neither happens automatically, so plan both from the start: vary who teaches, where and with what, use rewards found in real life, and go back to check. A skill that only works with you isn't finished.",
  keyFacts: [
    { label: "Generalisation", value: "Same skill, new person, place or material" },
    { label: "Maintenance", value: "Same skill, weeks or months later" },
    { label: "When to plan it", value: "Before you start teaching" },
    { label: "How to check", value: "Try it without prompts or extra rewards, somewhere new" },
    { label: "Most common mistake", value: "Same table, same cards, same therapist" },
  ],
  sections: [
    {
      id: "why",
      heading: "Why don't skills carry over by themselves?",
      blocks: [
        { type: "p", text: "Because the learner may have learned something slightly different from what you taught. If the red card always has a bent corner, \"touch red\" might mean \"touch the bent one\". If only Miss Huda asks him to wash his hands, washing hands may be a Miss Huda thing." },
        { type: "p", text: "It's nobody's fault, and it isn't stubbornness when he can't do it at home. He hasn't been taught it there yet." },
      ],
    },
    {
      id: "plan-it",
      heading: "How do you teach for generalisation?",
      blocks: [
        {
          type: "table",
          caption: "Planning variety for one skill: greeting people",
          head: ["Vary", "Instead of only", "Add"],
          rows: [
            ["People", "The therapist", "Mum, the driver, a classmate, the receptionist"],
            ["Places", "The therapy room", "The front door, the playground, a shop"],
            ["Wording", "\"Say hello\"", "\"Hi!\", \"Good morning\", a wave with no words"],
            ["His reply", "\"Hello\"", "\"Hi\", a wave, a nod"],
            ["Reward", "A sweet", "People smile and talk to him"],
          ],
        },
        { type: "p", text: "Change one thing at a time at first. New person, new room and new words on the same day is a different skill altogether." },
      ],
    },
    {
      id: "home-school",
      heading: "How do you get home and school working on the same skill?",
      blocks: [
        { type: "p", text: "Share one thing, not the whole programme. Give parents and teachers one skill a week, in one sentence, with how to help and what to do when it works. \"This week he's asking for help. If he taps your arm, stop and help straight away.\"" },
        { type: "p", text: "Ask what they'd like too. A skill the family needs every day gets practised every day." },
      ],
    },
    {
      id: "maintenance",
      heading: "How do you check a skill has lasted?",
      blocks: [
        { type: "p", text: "Go back to it on purpose, less and less often: after a week, after two, after a month. Ask once, give no hints and record what happens. If it's gone, a few practice sessions usually bring it back more quickly than the first time." },
        { type: "p", text: "Skills with a natural use look after themselves. A child who can ask for a snack will keep asking. Naming twelve farm animals from cards may fade, and that's worth remembering when goals are chosen." },
      ],
    },
  ],
  faqs: [
    { q: "What is an example of generalisation?", a: "A child learns to ask \"Can I play?\" with his LSA, then says it to a cousin at a birthday party without help." },
    { q: "What is the difference between generalisation and maintenance?", a: "Generalisation is about where, with whom and with what. Maintenance is about time: whether the skill is still there later." },
    { q: "When should you start working on generalisation?", a: "At the beginning. Use two or three sets of materials and more than one adult as soon as the learner has some success." },
    { q: "What does it mean when a child overgeneralises?", a: "They use a skill too widely, such as calling every man \"Daddy\". Teach the difference with clear examples of both." },
  ],
  sources: ["ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["natural-environment-teaching", "discrete-trial-training", "task-analysis-and-chaining", "modelling-and-video-modelling"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
