import type { Guide } from "./types";

// Reinforcement for trainees. Definitions: NCAEP 2020 (pp.28-29) and IBAO's
// required content (IBT Handbook v5, 2.1, 2.2, 2.6, 2.7, 6.3). Examples ours.

export const guide: Guide = {
  slug: "reinforcement-in-aba",
  category: "ABA skills",
  title: "Reinforcement in ABA: positive, negative and the schedules you'll use",
  metaTitle: "Reinforcement in ABA: Positive, Negative, Schedules",
  description:
    "What reinforcement means in ABA, why negative reinforcement isn't punishment, the five schedules, DRA, DRI and DRO, and the mistakes new therapists make.",
  keywords: ["reinforcement in ABA", "positive vs negative reinforcement", "schedules of reinforcement", "negative reinforcement examples", "DRA DRI DRO", "token economy ABA", "differential reinforcement"],
  answer:
    "Reinforcement is what happens after a behaviour that makes it more likely to happen again. Positive reinforcement adds something, such as praise or a toy. Negative reinforcement takes something away, such as a loud noise. Both increase behaviour. Punishment is the opposite: it makes behaviour less likely. You know something is a reinforcer only when the behaviour goes up.",
  keyFacts: [
    { label: "Positive reinforcement", value: "Something is added, and the behaviour increases" },
    { label: "Negative reinforcement", value: "Something is taken away, and the behaviour increases" },
    { label: "Evidence", value: "Reinforcement is one of 28 evidence-based practices in the 2020 NCAEP autism review" },
    { label: "Schedules", value: "Continuous, fixed ratio, variable ratio, fixed interval, variable interval" },
    { label: "Golden rule", value: "The learner decides what's reinforcing, not you" },
  ],
  sections: [
    {
      id: "positive-negative",
      heading: "What's the difference between positive and negative reinforcement?",
      blocks: [
        { type: "p", text: "Read \"positive\" as plus and \"negative\" as minus. They say whether something was added or removed, not whether it was nice." },
        {
          type: "table",
          caption: "Reinforcement and punishment, side by side",
          head: ["", "Behaviour goes up (reinforcement)", "Behaviour goes down (punishment)"],
          rows: [
            ["Something is added", "Positive reinforcement: she asks for the ball and gets it, so she asks more", "Positive punishment: he touches a hot pan and it burns, so he stops touching it"],
            ["Something is taken away", "Negative reinforcement: he puts on ear defenders and the noise fades, so he wears them more", "Negative punishment: she throws the toy and the toy is put away, so she throws less"],
          ],
        },
        { type: "p", text: "Negative reinforcement runs through your own day too. You fasten your seat belt and the beeping stops. You answer the phone and the ringing stops. You're more likely to do both again." },
        { type: "p", text: "It can also work on adults. A child screams, you give him the tablet, the screaming stops. He's been reinforced for screaming, and you've been reinforced for giving in." },
      ],
    },
    {
      id: "good-reinforcer",
      heading: "How do you choose a reinforcer that works?",
      blocks: [
        { type: "p", text: "Watch and offer choices, then let the data tell you. Praise is a reinforcer for some children and means nothing to others." },
        {
          type: "list",
          items: [
            "Watch free time. What does the child go to when nobody is asking for anything?",
            "Offer pairs. Hold up two items, note which one they take, then swap. This is a simple preference assessment, and your supervisor can show you the full method.",
            "Give it straight away. A reward ten minutes later may reinforce whatever they were doing just before it.",
            "Keep amounts small. Thirty seconds with a favourite toy stays valuable longer than ten minutes.",
            "Vary it, and check again often. What worked on Sunday may be boring by Wednesday.",
            "Pair it with praise and your company, so that people become rewarding too.",
          ],
        },
        { type: "p", text: "Ask the family about allergies, diet and religious or cultural preferences before you use food." },
      ],
    },
    {
      id: "schedules",
      heading: "What are the schedules of reinforcement?",
      blocks: [
        { type: "p", text: "A schedule says how often a behaviour is reinforced. Start by reinforcing every time while a skill is new, then thin it out so the skill lasts in real life, where nobody claps for every correct answer." },
        {
          type: "table",
          caption: "Five schedules of reinforcement",
          head: ["Schedule", "Reinforce", "Everyday example", "Typical effect"],
          rows: [
            ["Continuous", "Every time", "A light switch", "Fast learning, but it fades quickly once rewards stop"],
            ["Fixed ratio", "After a set number", "A sticker for every 5 sums", "Quick work, then a pause after the reward"],
            ["Variable ratio", "After a changing number", "Fishing", "Steady and long-lasting"],
            ["Fixed interval", "First response after a set time", "Checking the oven near the end", "Little at first, then a burst near the time"],
            ["Variable interval", "First response after a changing time", "Checking for a reply to a message", "Slow and steady"],
          ],
        },
        { type: "p", text: "Move in small steps. If the behaviour falls away, you've thinned too fast, so go back a step." },
      ],
    },
    {
      id: "differential",
      heading: "What do DRA, DRI and DRO mean?",
      blocks: [
        { type: "p", text: "They're ways of reducing a difficult behaviour by reinforcing something else. Together they're called differential reinforcement." },
        {
          type: "table",
          caption: "Three kinds of differential reinforcement, for a child who calls out in class",
          head: ["", "You reinforce", "Example"],
          rows: [
            ["DRA (alternative)", "A better behaviour that gets the same result", "Raising a hand gets the teacher's attention quickly"],
            ["DRI (incompatible)", "A behaviour that can't happen at the same time", "Reading quietly to a partner"],
            ["DRO (other)", "Any stretch of time without the behaviour", "A token for every 3 minutes without calling out"],
          ],
        },
        { type: "p", text: "DRA is often the most useful, because it teaches something. It works best when you know [the function of the behaviour](/guides/functions-of-behaviour)." },
      ],
    },
    {
      id: "mistakes",
      heading: "What mistakes do new therapists make with reinforcement?",
      blocks: [
        {
          type: "list",
          items: [
            "Bribing. A reinforcer comes after the behaviour you want. An offer made in the middle of a meltdown (\"stop and you can have it\") reinforces the meltdown.",
            "Vague praise. \"Good boy\" says nothing. \"You waited for your turn\" tells him what to repeat.",
            "Being slow. Have the reinforcer in your hand before you give the instruction.",
            "Always rewarding prompted answers the same as independent ones. Save the best for the independent ones.",
            "Withholding things a child needs. Food, water, the toilet, comfort and communication devices are not rewards to be earned.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "Is negative reinforcement the same as punishment?", a: "No. Reinforcement always increases a behaviour, and punishment always decreases one. Negative reinforcement increases a behaviour by taking away something unpleasant." },
    { q: "Isn't reinforcement just bribery?", a: "A bribe is offered to stop a behaviour that's already happening. Reinforcement is planned beforehand and follows the behaviour you want to see more of. It's closer to being paid for your work." },
    { q: "What is a token economy?", a: "The learner earns tokens, such as stars or counters, for agreed behaviours and swaps them for something they want. Tokens get their value from what they buy, so the swap has to be real and soon enough to matter." },
    { q: "Will a child always need rewards?", a: "That isn't the aim. Plans thin rewards out over time and move towards natural ones, such as getting the thing they asked for or enjoying the game." },
    { q: "Which schedule of reinforcement is best?", a: "Continuous while someone is learning a skill, then a thinner and less predictable one to keep it going. Your supervisor sets the schedule in the plan." },
  ],
  sources: ["ncaep", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["functions-of-behaviour", "prompting-and-prompt-fading", "discrete-trial-training", "ibt-exam"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
