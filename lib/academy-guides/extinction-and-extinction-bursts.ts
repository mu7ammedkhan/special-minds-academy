import type { Guide } from "./types";

// Extinction: NCAEP 2020, pp.28 and 85 ("should not be used in isolation").
// Burst figures: Lerman and Iwata (1995), abstract. Ethics: IBAO IBT content 6.5.

export const guide: Guide = {
  slug: "extinction-and-extinction-bursts",
  category: "Behaviour, data and practice",
  title: "Extinction in ABA: what it is, extinction bursts, and when not to use it",
  metaTitle: "Extinction in ABA and Extinction Bursts, Explained",
  description:
    "Extinction means a behaviour stops paying off. How it differs from ignoring, how often bursts really happen, and why it should never be used on its own.",
  keywords: ["extinction ABA", "extinction burst", "planned ignoring", "extinction vs ignoring", "escape extinction", "how long does an extinction burst last", "extinction examples ABA"],
  answer:
    "Extinction means a behaviour no longer gets what it used to get, so it fades. If shouting has always brought attention and now brings none, shouting drops. It isn't the same as ignoring, because attention isn't always the reason. It can get worse before it gets better, which is called an extinction burst. It should be used only as part of a supervised plan that also teaches a better way.",
  keyFacts: [
    { label: "What stops", value: "The payoff, whatever that is" },
    { label: "Not the same as", value: "Ignoring the child" },
    { label: "Extinction burst", value: "A temporary increase. Seen in 24% of 113 cases in one review" },
    { label: "Lower risk", value: "12% when combined with other procedures, 36% when used alone" },
    { label: "Never", value: "On your own, or for behaviour that could hurt someone, without a plan" },
  ],
  sections: [
    {
      id: "not-ignoring",
      heading: "Is extinction the same as ignoring?",
      blocks: [
        { type: "p", text: "Only when the behaviour is for attention. For anything else, ignoring may do nothing, or even reward it." },
        {
          type: "table",
          caption: "What extinction means for each function",
          head: ["He does it to", "Extinction would mean", "Ignoring him would"],
          rows: [
            ["Get attention", "No attention for the behaviour", "Fit"],
            ["Escape work", "The work stays, with help", "Reward it, because the work stops"],
            ["Get the tablet", "No tablet for the behaviour", "Do little, if he takes it himself"],
            ["Feel something", "Changing the feeling, which is specialist work", "Do nothing"],
          ],
        },
        { type: "p", text: "You ignore the behaviour, never the child. Stay near, keep your face calm, and be ready the second he does something better." },
      ],
    },
    {
      id: "burst",
      heading: "What is an extinction burst?",
      blocks: [
        { type: "p", text: "A short increase when the payoff first stops. Think of a lift button: when the lift doesn't come, you press it harder, and several times, before you take the stairs." },
        { type: "p", text: "It's less common than many people are taught. Lerman and Iwata looked at 113 sets of data in 1995 and found a burst in 24% of cases. It appeared in 36% when extinction was used alone, but in 12% when it was combined with other procedures." },
        { type: "p", text: "The danger is giving in halfway. If shouting hasn't worked for five minutes and screaming then does, you've taught him to go straight to screaming." },
      ],
    },
    {
      id: "with-what",
      heading: "What should go alongside extinction?",
      blocks: [
        { type: "p", text: "The 2020 NCAEP autism review says extinction shouldn't be used in isolation. A good plan has these parts:" },
        {
          type: "list",
          items: [
            "A functional behaviour assessment, so you know what the payoff is",
            "A better way to get the same thing, such as [asking for a break](/guides/functional-communication-training)",
            "Plenty of reinforcement for that better way",
            "Changes beforehand, so the behaviour is needed less",
            "A safety plan, and a clear point at which to stop",
          ],
        },
      ],
    },
    {
      id: "when-not",
      heading: "When should you not use extinction?",
      blocks: [
        {
          type: "list",
          items: [
            "When a burst could hurt him or someone else, unless a supervisor has planned for it",
            "When not every adult can do it every time",
            "When the behaviour might be telling you about pain, fear or illness",
            "When it would mean refusing food, water, the toilet, comfort or communication",
            "When you're on your own and unsure",
          ],
        },
        { type: "p", text: "If a child is very distressed, stop and get help. IBAO's IBT content includes the ethical use of extinction and the client's rights for a reason. A plan that can't be carried out kindly needs changing." },
      ],
    },
  ],
  faqs: [
    { q: "How long does an extinction burst last?", a: "It varies, and there's no reliable number to promise a family. Record how often and how long, and call your supervisor if it's rising or unsafe." },
    { q: "What is spontaneous recovery?", a: "When a behaviour that had stopped comes back for a while, often after a break. Respond as the plan says and it usually fades again." },
    { q: "Is planned ignoring cruel?", a: "It can be, if a child in real need is ignored. Done properly, only one behaviour goes unanswered, for a known reason, while the child gets lots of attention for everything else." },
    { q: "Can LSAs use extinction in class?", a: "Only as part of a written plan with a supervisor behind it. Without one, focus on prevention and on responding quickly to good behaviour." },
  ],
  sources: ["lermanIwata", "ncaep", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["functional-communication-training", "functions-of-behaviour", "antecedent-strategies", "behaviour-intervention-plan"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
