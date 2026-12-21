import type { Guide } from "./types";

// Selective mutism. NHS page.

export const guide: Guide = {
  slug: "selective-mutism-at-school",
  category: "Supporting children in class",
  title: "Selective mutism at school: how to support a child who can't speak in class",
  metaTitle: "Selective Mutism at School: How LSAs Can Help",
  description:
    "Selective mutism is anxiety, not stubbornness. How an LSA can take the pressure off speaking, what to say and avoid, and why toilet and water breaks matter.",
  keywords: ["selective mutism at school", "selective mutism teaching assistant", "child won't talk at school", "selective mutism strategies classroom", "selective mutism bilingual child"],
  answer:
    "Take away the pressure to speak. Selective mutism is an anxiety disorder: the child isn't refusing to talk, they can't in that situation. Chat without asking questions, accept nods, pointing or writing, and don't bribe, beg or make a fuss when a word comes. Make sure they can reach the toilet and drink without asking. Specialist help works best early.",
  keyFacts: [
    { label: "What it is", value: "An anxiety disorder, not a choice" },
    { label: "How common", value: "About 1 in 140 young children (NHS)" },
    { label: "More common in", value: "Girls, and children who recently moved country" },
    { label: "First step", value: "Remove the pressure to speak" },
  ],
  sections: [
    {
      id: "looks-like",
      heading: "What does selective mutism look like?",
      blocks: [
        { type: "p", text: "A child who talks non-stop at home and is silent at school. When someone expects an answer, they may go still, with a frozen face. Adults often read it as rude, sulky or stubborn. Some children can nod, point or whisper, and others can't communicate at all when they're anxious." },
        { type: "p", text: "It often shows up when a child starts nursery or school. A new arrival who is quiet while learning the language is different, and the NHS guidelines allow two months in a new setting before it counts. If you aren't sure, tell the teacher what you're seeing, and find out how the child talks at home." },
      ],
    },
    {
      id: "say",
      heading: "What should you say, and what should you avoid?",
      blocks: [
        {
          type: "table",
          caption: "Lowering the pressure",
          head: ["Instead of", "Try"],
          rows: [
            ["\"What's your name? Can you tell me?\"", "\"I'm Mariam. I'm going to draw a cat.\""],
            ["\"Say good morning!\"", "A smile and a wave, then move on"],
            ["\"If you say it, you can have a sticker\"", "\"You can point to the one you want\""],
            ["\"She spoke! Everyone, she spoke!\"", "Answer what she said, as if it's normal"],
            ["\"Has the cat got your tongue?\"", "Silence is fine. Keep playing"],
          ],
        },
        { type: "p", text: "Comments are easier than questions. \"This tower's getting tall\" leaves room to answer without asking for it." },
      ],
    },
    {
      id: "daily",
      heading: "What daily problems should you plan for?",
      blocks: [
        { type: "p", text: "The NHS warns about something many adults miss. Children who can't ask for the toilet may hold on for hours, or avoid eating and drinking so that they don't need to go. Solve that in the first week." },
        {
          type: "list",
          items: [
            "Agree a card or a hand signal for the toilet, or let them simply go.",
            "Keep a water bottle on the table.",
            "Check quietly at playtime if they're hurt or upset. They may not tell you.",
            "Let them answer the register by raising a hand.",
            "Warn other adults, including supply teachers and bus staff.",
          ],
        },
      ],
    },
    {
      id: "progress",
      heading: "How does a child move towards speaking?",
      blocks: [
        { type: "p", text: "In very small steps, planned with a specialist. It usually starts with feeling relaxed at school, then speaking to one person, then to more people and in more places. You may be asked to be that first person, because you have the time to build trust." },
        { type: "p", text: "Don't invent the steps yourself, and don't rush because one word slipped out. A child who's praised loudly for a whisper may not risk it again." },
      ],
    },
  ],
  faqs: [
    { q: "Is selective mutism the same as autism?", a: "No, they're separate, although a child can have both. A child with selective mutism speaks freely where they feel safe, such as at home." },
    { q: "Will the child grow out of it?", a: "The NHS advises not to accept \"they'll grow out of it\" or \"they're just shy\". Most children can overcome it with the right help, and it takes longer the later it starts." },
    { q: "Should I speak for the child?", a: "Not as a habit. Give them another way to answer, such as pointing or a choice of two cards. If someone asks them a question, you can say \"she'll show you\"." },
    { q: "Who can help in the UAE?", a: "Start with the school counsellor or head of inclusion. A speech and language therapist or psychologist with experience of selective mutism can plan the steps with the school and family." },
  ],
  sources: ["nhsSelectiveMutism"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["pairing-and-rapport", "supporting-a-child-who-uses-aac", "developmental-language-disorder-in-class", "helping-a-child-at-playtime"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
