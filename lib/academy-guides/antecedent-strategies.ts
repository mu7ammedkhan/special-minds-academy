import type { Guide } from "./types";

// Antecedent-based intervention and behavioural momentum: NCAEP 2020, pp.28, 63
// and 70. NCR, momentum and choice are on IBAO's IBT content, 6.2.

export const guide: Guide = {
  slug: "antecedent-strategies",
  category: "Behaviour, data and practice",
  title: "Antecedent strategies: preventing behaviour before it starts",
  metaTitle: "Antecedent Strategies: Preventing Behaviour in Class",
  description:
    "Practical antecedent strategies for class and home: choice, warnings, easy tasks first, planned attention and changes to the room, with the reason each works.",
  keywords: ["antecedent strategies", "antecedent interventions ABA", "preventing challenging behaviour classroom", "behavioural momentum", "noncontingent reinforcement", "proactive behaviour strategies", "offering choices autism"],
  answer:
    "Antecedent strategies change what happens before a behaviour, so it's less likely to be needed. Examples are offering choices, warning before a change, starting with easy tasks, giving attention before it's demanded, and moving a seat away from the noise. They're often the quickest thing you can try, and they work best when they match the reason for the behaviour.",
  keyFacts: [
    { label: "Antecedent", value: "What's happening just before the behaviour" },
    { label: "Easy wins", value: "Choice, warnings, shorter tasks, a better seat" },
    { label: "Behavioural momentum", value: "A few easy requests, then the hard one" },
    { label: "Planned attention", value: "Attention on a timer, before it's asked for" },
    { label: "Evidence", value: "Antecedent-based intervention is an evidence-based practice in the 2020 NCAEP review, from 49 studies" },
  ],
  sections: [
    {
      id: "why-first",
      heading: "Why start with what happens before?",
      blocks: [
        { type: "p", text: "Because once a child is on the floor, you're managing, not teaching. Look at the ten minutes before instead. Moving a table, or handing out the worksheet after the song and not during it, can remove the problem without anyone being told off." },
      ],
    },
    {
      id: "toolkit",
      heading: "Which antecedent strategies work in a classroom?",
      blocks: [
        {
          type: "table",
          caption: "Strategies and when to use them",
          head: ["Strategy", "In practice", "Helps when he's trying to"],
          rows: [
            ["Choice", "\"Pen or pencil? Table or floor?\"", "Escape, or have some control"],
            ["Warning", "\"Two more minutes, then tidy up\", with a timer", "Keep something he's enjoying"],
            ["Shorter task", "Fold the sheet so he sees three sums", "Escape"],
            ["Easy ones first", "\"Touch your nose. High five. Now write your name.\"", "Escape"],
            ["Planned attention", "A quick word every five minutes, whatever he's doing", "Get attention"],
            ["Change the place", "Away from the door, the fan or a certain classmate", "Get away from noise or people"],
            ["Movement built in", "He hands out the books", "Get a feeling he needs"],
          ],
        },
      ],
    },
    {
      id: "momentum",
      heading: "What is behavioural momentum?",
      blocks: [
        { type: "p", text: "You ask for two or three things he nearly always does, quickly and with praise, then ask for the hard one while he's on a roll. \"Clap! Jump! High five! Shoes on.\" It works best straight away, with no gap, and with easy requests he really enjoys. If he starts refusing the easy ones, you've overused it." },
      ],
    },
    {
      id: "ncr",
      heading: "What is noncontingent reinforcement?",
      blocks: [
        { type: "p", text: "It means giving someone what they want on a schedule, without waiting for any behaviour. If a girl shouts for attention about every ten minutes, an adult visits her every five. She doesn't need to shout, because it's coming anyway." },
        { type: "p", text: "Set a silent timer. If you wait until you remember, you'll arrive just after the shout, which is the one moment to avoid." },
      ],
    },
    {
      id: "limits",
      heading: "What can't antecedent strategies do?",
      blocks: [
        { type: "p", text: "They prevent, but they don't teach. If you remove every hard thing for ever, the child never learns to handle it. Use the calmer time you've gained to teach a skill, such as [asking for a break](/guides/functional-communication-training), then slowly bring the difficulty back." },
      ],
    },
  ],
  faqs: [
    { q: "What is an example of an antecedent strategy?", a: "Giving a two-minute warning before the end of playtime. The change happens before the usual upset, so it's less likely." },
    { q: "What is the difference between antecedent and consequence strategies?", a: "Antecedent strategies come before the behaviour and try to prevent it. Consequence strategies are how you respond afterwards. Good plans include both." },
    { q: "Isn't giving choices letting the child win?", a: "You decide what the choices are. \"Maths first or reading first?\" gets both done, and the child has a say." },
    { q: "Can I use these without a supervisor?", a: "Everyday ones such as choices, warnings and seating are good teaching for everyone. Planned schedules for a serious behaviour belong in a written plan." },
  ],
  sources: ["ncaep", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["visual-supports", "functions-of-behaviour", "functional-communication-training", "motivating-operations"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
