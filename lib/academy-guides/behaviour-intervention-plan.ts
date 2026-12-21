import type { Guide } from "./types";

// Reading and carrying out a BIP, for therapists and LSAs. Role limits and
// consent follow IBAO's handbook (7.2) and Ethical Guidelines (1.3, 1.4).

export const guide: Guide = {
  slug: "behaviour-intervention-plan",
  category: "Behaviour, data and practice",
  title: "Behaviour intervention plans (BIPs): how to read one and follow it",
  metaTitle: "Behaviour Intervention Plan (BIP): How to Follow One",
  description:
    "What's in a behaviour intervention plan, the questions to ask before your first day with it, how to follow it the same way each time, and when to speak up.",
  keywords: ["behaviour intervention plan", "BIP ABA", "behaviour support plan school", "how to implement a behaviour plan", "treatment integrity", "BIP example", "behaviour plan for LSA"],
  answer:
    "A behaviour intervention plan (BIP) sets out what a behaviour looks like, why it probably happens, how to prevent it, what to teach instead and how every adult should respond. A behaviour analyst writes it after an assessment. If you're a therapist or LSA, your job is to follow it the same way each time, record what happens and tell your supervisor when it isn't working.",
  keyFacts: [
    { label: "Written by", value: "A behaviour analyst, after an assessment" },
    { label: "Followed by", value: "Every adult who works with the child" },
    { label: "Five parts", value: "Definition, function, prevention, teaching, response" },
    { label: "Your job", value: "Follow, record, report" },
    { label: "Not your job", value: "Changing it on your own" },
  ],
  sections: [
    {
      id: "whats-in-it",
      heading: "What's in a behaviour intervention plan?",
      blocks: [
        {
          type: "table",
          caption: "A plan for one behaviour, in five lines",
          head: ["Part", "Example"],
          rows: [
            ["Definition", "Leaves the classroom without permission, both feet past the door"],
            ["Likely function", "Escape from noisy group work"],
            ["Prevention", "Seat near the wall, a warning before group work, group of three"],
            ["Teach instead", "Shows the \"quiet place\" card"],
            ["Response", "If he shows the card: go with him at once. If he leaves: follow at a distance, keep him safe, say little, return when calm"],
          ],
        },
        { type: "p", text: "Longer plans add goals, data sheets, a safety section and who to call. If a plan has only the last row, it's a list of reactions, not a plan. Ask about the rest." },
      ],
    },
    {
      id: "before-you-start",
      heading: "What should you ask before you use a plan?",
      blocks: [
        {
          type: "list",
          items: [
            "Can someone show me, not only tell me? Watch it done, then do it while they watch.",
            "What does the behaviour look like just before it starts?",
            "What exactly do I say? The words matter when six adults share a plan.",
            "Am I allowed to touch or block him, and have I been trained to?",
            "What do I write down, and where?",
            "When do I stop and call someone, and who is it today?",
          ],
        },
      ],
    },
    {
      id: "same-way",
      heading: "Why does doing it the same way matter so much?",
      blocks: [
        { type: "p", text: "Because the team is testing an idea. If four people follow the plan and one gives in on Tuesdays, the child learns that it's worth trying on everyone, and nobody can tell whether the plan was wrong or just not used. This is called treatment integrity." },
        { type: "p", text: "A simple check is to list the plan's steps and tick the ones you did after each incident. If you managed 6 of 8, that's 75%. Bring it to supervision without embarrassment, because a step everyone misses is probably too hard to do in a real classroom." },
      ],
    },
    {
      id: "speak-up",
      heading: "When should you raise a concern?",
      blocks: [
        { type: "p", text: "The same day if someone was hurt, the behaviour looks new, the child is very distressed, or you did something the plan doesn't allow. Within the week if the numbers aren't moving, or the plan doesn't fit the day." },
        { type: "p", text: "Say what you saw and leave the conclusion open: \"The card worked four times out of five in the morning, and none after lunch. I'm not sure why.\" That's more use than \"it isn't working\"." },
        { type: "p", text: "Speak up, too, if a plan seems harsh or the family hasn't agreed to it. IBAO's ethical guidelines ask for the least invasive option that works, and for written consent." },
      ],
    },
  ],
  faqs: [
    { q: "What is the difference between an FBA and a BIP?", a: "The functional behaviour assessment finds out why the behaviour happens. The behaviour intervention plan says what everyone will do about it." },
    { q: "Is a BIP the same as an IEP?", a: "No. An IEP covers a pupil's learning goals and support across school. A behaviour plan covers particular behaviours, and may be attached to the IEP." },
    { q: "Can an LSA write a behaviour plan?", a: "Writing one is the analyst's job. An LSA's notes and ideas are valuable, and the best plans are written with the people who'll use them." },
    { q: "How often should a behaviour plan be reviewed?", a: "The plan should say. Ask for an earlier review if the data is flat, the behaviour changes or the child moves class." },
  ],
  sources: ["ibaoEthics", "ibaoIbtHandbook", "ncaep"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["functional-behaviour-assessment", "antecedent-strategies", "aba-session-notes", "functions-of-behaviour"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
