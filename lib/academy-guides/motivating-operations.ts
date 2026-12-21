import type { Guide } from "./types";

// Motivation and the SD: IBAO's IBT content, 2.4 (establishing operations) and
// 2.5 (discriminative stimulus). Examples ours.

export const guide: Guide = {
  slug: "motivating-operations",
  category: "Behaviour, data and practice",
  title: "Motivating operations vs SD: wanting it, and knowing it's available",
  metaTitle: "Motivating Operations vs SD in ABA, With Examples",
  description:
    "Motivating operations explained in plain English: what changes how much a learner wants something, how that differs from an SD, and how to use it in sessions.",
  keywords: ["motivating operations", "MO vs SD", "establishing operation", "abolishing operation", "discriminative stimulus", "motivating operations examples", "SD ABA"],
  answer:
    "A motivating operation (MO) is anything that changes how much someone wants something right now. Salty crisps make water more valuable, while a big drink makes it less so. An SD, or discriminative stimulus, is a signal that the thing is available: a tap, or a friend holding a bottle. In short, the MO makes you want it and the SD tells you that you can get it.",
  keyFacts: [
    { label: "MO", value: "Changes how much you want something" },
    { label: "Establishing operation", value: "Makes you want it more" },
    { label: "Abolishing operation", value: "Makes you want it less" },
    { label: "SD", value: "Signals that it's available now" },
    { label: "In sessions", value: "If a reward has stopped working, check the MO first" },
  ],
  sections: [
    {
      id: "difference",
      heading: "What's the difference between an MO and an SD?",
      blocks: [
        { type: "p", text: "Ask: does this change whether he wants it, or whether he can get it?" },
        {
          type: "table",
          caption: "MO or SD?",
          head: ["Situation", "MO (wanting)", "SD (available)"],
          rows: [
            ["Buying a coffee", "You slept badly", "The café's \"Open\" sign"],
            ["Asking for a turn on the swing", "He hasn't been on it all day", "The swing is empty"],
            ["Asking for help", "The lid is stuck", "An adult is standing nearby"],
            ["Asking for crisps", "He skipped breakfast", "The crisps are on the table"],
          ],
        },
        { type: "p", text: "If the lid isn't stuck, no number of adults nearby will make him ask for help." },
      ],
    },
    {
      id: "eo-ao",
      heading: "What are establishing and abolishing operations?",
      blocks: [
        { type: "p", text: "They're the two directions an MO can go. An establishing operation makes something more valuable and brings on behaviour that has got it before. An abolishing operation does the opposite. Not seeing the train set since Thursday is establishing, and an hour with it before you arrive is abolishing." },
        { type: "p", text: "They work on unpleasant things too. A headache makes quiet more valuable, so a child with a headache may work harder to get out of a noisy room. The lesson is the same as yesterday, but the motivation to escape isn't." },
      ],
    },
    {
      id: "use-it",
      heading: "How do you use motivation in a session?",
      blocks: [
        {
          type: "list",
          items: [
            "Keep one or two favourites for sessions only, so they stay special.",
            "Ask parents what he's had today. If he's just eaten, don't rely on food.",
            "Give small amounts and stop while he still wants more.",
            "Teach requests when wanting is high: drinks after running, help with a box that sticks.",
            "Work on hard things early, before the rewards wear thin.",
          ],
        },
        { type: "p", text: "Create wanting by timing, not by going without. Meals, water, rest and comfort are never held back to make a session easier." },
      ],
    },
    {
      id: "read-the-day",
      heading: "How does this explain a bad day?",
      blocks: [
        { type: "p", text: "The same worksheet, room and LSA can still produce a very different morning. Poor sleep, hunger, a cold, Ramadan hours, a new baby at home or a fire drill can all change what a child wants and what he can put up with. Note them on your data sheet. A week of \"slept 4 hours\" beside every hard day tells the team something no behaviour chart will." },
      ],
    },
  ],
  faqs: [
    { q: "What is an example of a motivating operation?", a: "Being thirsty. It makes water more valuable, and makes you more likely to do whatever usually gets you water." },
    { q: "What does SD stand for?", a: "Discriminative stimulus. It's a signal that a behaviour is likely to be reinforced now, such as a teacher looking up when a pupil raises a hand." },
    { q: "Is an MO an antecedent?", a: "Yes. Both MOs and SDs come before the behaviour. One changes wanting, and the other signals that it's available." },
    { q: "Why did my reinforcer stop working?", a: "Often because he's had enough of it, which is an abolishing operation. Give less each time, offer a choice, or put it away for a few days." },
  ],
  sources: ["ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["preference-assessments", "verbal-operants", "reinforcement-in-aba", "antecedent-strategies"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
