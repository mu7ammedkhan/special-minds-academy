import type { Guide } from "./types";

// Token economy: NCAEP 2020 (p.112) places it within reinforcement; IBAO's IBT
// content lists conditioned reinforcers and tokens (2.7).

export const guide: Guide = {
  slug: "token-economy",
  category: "Teaching skills",
  title: "Token boards: how to set up a token economy that works",
  metaTitle: "Token Economy in ABA: How to Set Up a Token Board",
  description:
    "How to build a token board a child understands, choose rewards, set the price and fade it out, and why taking tokens away usually backfires in class.",
  keywords: ["token economy", "token board ABA", "token economy classroom", "token board for autism", "conditioned reinforcers", "token economy examples", "backup reinforcers"],
  answer:
    "In a token economy, a learner earns tokens, such as stars or counters, for agreed behaviours and swaps them for something they want. Tokens let you reinforce at once without stopping the lesson. It works when the learner chooses the reward, the first swap comes quickly, and tokens are given for clear behaviours. The aim is to need the board less over time.",
  keyFacts: [
    { label: "Token", value: "Something small with no value of its own: a star, counter or tick" },
    { label: "Backup reinforcer", value: "What the tokens buy" },
    { label: "Start small", value: "One or two tokens for the first swap" },
    { label: "Say why", value: "Name the behaviour each time you give one" },
    { label: "Evidence", value: "Included under reinforcement in the 2020 NCAEP autism review" },
  ],
  sections: [
    {
      id: "set-up",
      heading: "How do you set up a token board?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Pick one or two behaviours", body: "Say what to do, not what to stop: \"hand up before talking\", not \"no shouting\"." },
            { title: "Let the learner choose the reward", body: "Offer real choices each time. A reward you picked last Monday may mean nothing today." },
            { title: "Teach what a token is", body: "Give one token for something easy and swap it straight away. Repeat until the learner reaches for the swap without help." },
            { title: "Raise the price slowly", body: "Two tokens, then three, then five. If effort drops, the price went up too fast." },
            { title: "Swap when you said you would", body: "A full board and \"later\" teaches that tokens are worthless." },
          ],
        },
      ],
    },
    {
      id: "example",
      heading: "What does a token board look like in a lesson?",
      blocks: [
        { type: "p", text: "Omar, 7, finds writing hard. His board has five spaces and a picture of the building bricks he chose. He earns a star for each sentence he starts by himself. The first star comes within a minute, because his LSA is watching for it. \"You started on your own. Star.\" Five stars, then five minutes with the bricks, then a new board." },
        { type: "p", text: "The LSA gives the star without a speech, and doesn't comment when he stops writing. She waits, then rewards the next start." },
      ],
    },
    {
      id: "taking-away",
      heading: "Should you take tokens away for bad behaviour?",
      blocks: [
        { type: "p", text: "Not unless a supervisor's plan says so. Taking tokens away is called response cost, a form of punishment. In practice it often starts an argument, and a child who has lost everything by 9.30 has no reason to try until tomorrow." },
        { type: "p", text: "Not earning is enough. If he shouts, he simply doesn't get a token for that moment, and the next raised hand still counts." },
      ],
    },
    {
      id: "fading",
      heading: "How do you fade a token board?",
      blocks: [
        { type: "p", text: "Ask for a little more per token, make the board longer, then move to a daily or weekly swap. Keep the praise going throughout, because praise is what stays when the board has gone. Some learners like to run their own board, ticking off their own work, and that's a good step towards independence." },
        { type: "p", text: "If nothing changes after a week or two, check the reward first, then the speed. [Preference assessments](/guides/preference-assessments) show how to find out what someone really wants." },
      ],
    },
  ],
  faqs: [
    { q: "What can you use as tokens?", a: "Stars, counters, magnets, stamps or ticks. Match them to the learner: small counters aren't safe for a child who puts things in their mouth." },
    { q: "What age is a token economy good for?", a: "It depends on understanding more than age. The learner needs to see that a token leads to something. Adults use them too, as loyalty cards." },
    { q: "Can a whole class use one?", a: "Yes. Keep the behaviours few and clear, and make sure every child can realistically earn. A child who never wins stops playing." },
    { q: "Is a token board the same as a sticker chart?", a: "Nearly. The difference is the swap. Stickers with nothing behind them are praise you can see, which is enough for some children and not for others." },
  ],
  sources: ["ncaep", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["reinforcement-in-aba", "preference-assessments", "visual-supports", "antecedent-strategies"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
