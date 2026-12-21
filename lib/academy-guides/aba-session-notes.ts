import type { Guide } from "./types";

// Notes: records kept at least 7 years, confidentiality and reporting from
// IBAO's Ethical Guidelines (1.5, 1.6); IBT content 7.3 and 7.6.

export const guide: Guide = {
  slug: "aba-session-notes",
  category: "Behaviour, data and practice",
  title: "How to write ABA session notes, with examples of good and bad ones",
  metaTitle: "ABA Session Notes: How to Write Them, With Examples",
  description:
    "What to put in an ABA or LSA session note, a simple structure, weak lines rewritten as strong ones, and how to handle injuries, concerns and privacy.",
  keywords: ["ABA session notes", "session note example ABA", "how to write session notes", "LSA daily report example", "shadow teacher notes", "objective writing ABA", "RBT session notes"],
  answer:
    "A good session note says what you worked on, what the learner did, how much help they needed and what someone should do next, in facts another person could picture. Write it the same day. Leave out guesses about feelings or motives, and keep other children's names out. Imagine the parents, your supervisor and a stranger reading it in two years' time.",
  keyFacts: [
    { label: "When", value: "The same day, ideally within the hour" },
    { label: "Length", value: "A short paragraph and your data" },
    { label: "Style", value: "Facts first: what you saw and heard" },
    { label: "Keep for", value: "At least 7 years under IBAO's guidelines, or longer if local rules say so" },
    { label: "Never include", value: "Other children's names, gossip, a diagnosis of your own" },
  ],
  sections: [
    {
      id: "structure",
      heading: "What should a session note include?",
      blocks: [
        {
          type: "table",
          caption: "A simple structure, with an example",
          head: ["Part", "Example"],
          rows: [
            ["Basics", "14 Jan, 9:00–11:00, home, Mum present for the last 20 minutes"],
            ["What we worked on", "Asking for help; sitting for a book; hand washing"],
            ["What happened", "Asked for help 7 times, 5 without a prompt. Sat for 4 minutes, up from 3 last session"],
            ["Behaviour", "One episode of crying, 3 minutes, when the tablet ended. Settled with the timer and a choice of book"],
            ["Anything unusual", "Rubbing his left ear all morning. Told Mum"],
            ["Next time", "Try asking for help with Grandma. Start the timer before the tablet"],
          ],
        },
      ],
    },
    {
      id: "rewrite",
      heading: "What do weak and strong notes look like?",
      blocks: [
        {
          type: "table",
          caption: "Weak lines, rewritten",
          head: ["Weak", "Why", "Better"],
          rows: [
            ["\"Great session!\"", "Tells nobody anything", "\"Completed 8 of 10 matching tasks without help\""],
            ["\"He was angry\"", "A guess about feelings", "\"He shouted and pushed the chair over\""],
            ["\"Refused to work\"", "No context", "\"Said 'no' and turned away when shown the writing sheet, 3 times\""],
            ["\"Tired because parents let him stay up\"", "Blame, and second-hand", "\"Dad said he slept about 5 hours. Yawning from 9:15\""],
            ["\"Hit Maya K. again\"", "Names another child", "\"Hit a classmate on the arm once, open hand. No mark seen\""],
          ],
        },
      ],
    },
    {
      id: "test",
      heading: "How do you know a note is good enough?",
      blocks: [
        { type: "p", text: "Ask whether someone covering for you tomorrow could run the session from it. Then read it as a parent. Everything true and necessary can be said respectfully, and if you'd be ashamed for them to read a line, change it." },
      ],
    },
    {
      id: "concerns",
      heading: "What about injuries and worries?",
      blocks: [
        { type: "p", text: "Don't leave them in the session note and hope someone notices. If you see an injury, or a child says something that worries you, tell the right person straight away under your employer's safeguarding policy, then write down the facts: time, exact words, what you saw. Don't question the child, and don't investigate." },
        { type: "p", text: "Bumps and falls during a session need an incident form as well as a line in the note." },
      ],
    },
    {
      id: "privacy",
      heading: "How do you keep notes private?",
      blocks: [
        {
          type: "list",
          items: [
            "Use your employer's system, not your own phone notes or WhatsApp.",
            "Use initials if that's the policy, and never a full name in a message.",
            "Don't leave a data folder in the car or on the classroom table.",
            "Don't paste notes into an AI tool or translator unless your employer has approved it.",
            "Remember that the family has a right to see their child's records.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "How long should an ABA session note be?", a: "Usually a short paragraph plus your data. If it takes more than ten minutes, you may be writing things nobody needs." },
    { q: "What does objective mean in session notes?", a: "Something another person in the room would agree happened. \"Cried for 3 minutes\" is objective. \"Was being difficult\" is an opinion." },
    { q: "Should LSAs write daily notes for parents?", a: "Follow the school's rules, as many want messages to go through the class teacher. A short, positive, factual line is usually enough, with worries raised in person by the right member of staff." },
    { q: "Can I correct a note later?", a: "Add a dated correction and leave the original as it was. Changing a record without saying so can look like hiding something." },
  ],
  sources: ["ibaoEthics", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["aba-data-collection-methods", "aba-ethics-for-therapists", "aba-graphs", "behaviour-intervention-plan"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
