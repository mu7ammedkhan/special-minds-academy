import type { Guide } from "./types";

// Verbal behaviour: IBAO's IBT content, 5.4 (echoic, tact, mand, intraverbal).

export const guide: Guide = {
  slug: "verbal-operants",
  category: "Teaching skills",
  title: "Mand, tact, echoic, intraverbal: the verbal operants made simple",
  metaTitle: "Mand, Tact, Echoic, Intraverbal: Verbal Operants",
  description:
    "The four verbal operants every ABA therapist learns: what mand, tact, echoic and intraverbal mean, how to tell them apart and why mands come first.",
  keywords: ["mand and tact", "verbal operants", "mand tact echoic intraverbal", "verbal behaviour ABA", "mand training", "difference between mand and tact", "teaching requests ABA"],
  answer:
    "Verbal operants sort language by what it's for. A mand is a request: \"water\" because you're thirsty. A tact is a label: \"water\" because you see the sea. An echoic is copying: you say \"water\", they say \"water\". An intraverbal is a reply to someone's words: \"What do fish swim in?\" \"Water.\" One word can be all four, and a child can have one without the others.",
  keyFacts: [
    { label: "Mand", value: "Asking for something. The speaker gets what they asked for" },
    { label: "Tact", value: "Naming or commenting on something they see, hear or feel" },
    { label: "Echoic", value: "Repeating what was said" },
    { label: "Intraverbal", value: "Answering, chatting, filling in a song" },
    { label: "Where it comes from", value: "B.F. Skinner's analysis of language, and part of IBAO's IBT content" },
  ],
  sections: [
    {
      id: "tell-them-apart",
      heading: "How do you tell the verbal operants apart?",
      blocks: [
        { type: "p", text: "Ask two questions: what set it off, and what did they get for it? Take the word \"bubbles\":" },
        {
          type: "table",
          caption: "One word, four jobs",
          head: ["Operant", "What set it off", "What they say", "What follows"],
          rows: [
            ["Mand", "She wants bubbles", "\"Bubbles!\"", "You blow bubbles"],
            ["Tact", "She sees bubbles in the bath", "\"Bubbles!\"", "\"Yes, lots of bubbles!\""],
            ["Echoic", "You say \"bubbles\"", "\"Bubbles\"", "\"Great talking!\""],
            ["Intraverbal", "You ask \"What did we blow outside?\"", "\"Bubbles\"", "The conversation goes on"],
          ],
        },
        { type: "p", text: "It doesn't have to be speech. A sign, a picture card or a button on a device can be a mand or a tact in the same way." },
      ],
    },
    {
      id: "why-it-matters",
      heading: "Why does the difference matter?",
      blocks: [
        { type: "p", text: "Because knowing a word in one way doesn't mean having it in another. A boy may name 60 pictures at the table and still cry at the fridge because he can't ask for juice. On paper he \"knows\" the word. He's never been taught to use it when he's thirsty." },
      ],
    },
    {
      id: "mands-first",
      heading: "Why do programmes often start with mands?",
      blocks: [
        { type: "p", text: "Because requests pay off straight away for the learner. Asking gets them what they want, which makes talking worth the effort, and it can replace crying or grabbing." },
        {
          type: "steps",
          items: [
            { title: "Find what they want right now", body: "No wanting, no mand. Watch what they reach for." },
            { title: "Set up a reason to ask", body: "Put the train on a high shelf, give one piece of track, or pause with the bubble wand in your hand." },
            { title: "Wait, then model", body: "Look expectant for a few seconds. If nothing comes, say the word or show the sign." },
            { title: "Hand it over at once", body: "Any fair attempt counts at first. Clear speech can come later." },
            { title: "Drop the question", body: "Try not to ask \"What do you want?\" every time, or they'll learn to wait for it." },
          ],
        },
        { type: "p", text: "Dozens of short chances in a day beat one long session. And never hold back food, water, comfort or the toilet to make someone ask." },
      ],
    },
    {
      id: "building-on",
      heading: "How do you move from one operant to the next?",
      blocks: [
        { type: "p", text: "Use the one they have to reach the one they don't. If he can copy \"apple\", say \"apple\" while he reaches for one, then fade your voice until he asks alone. Once he can name an apple, ask \"Which fruit is red and crunchy?\" with the apple in sight, then with it hidden." },
        { type: "p", text: "Your supervisor decides the order, often from an assessment such as the VB-MAPP. [VB-MAPP, ABLLS and AFLS](/guides/vb-mapp-ablls-afls) explains what those look at." },
      ],
    },
  ],
  faqs: [
    { q: "What is the difference between a mand and a tact?", a: "A mand asks for something and gets it. A tact names something and gets attention or a reply. \"Biscuit!\" at the cupboard is a mand; \"biscuit!\" at a picture in a book is a tact." },
    { q: "Is \"what do you want?\" answered with \"juice\" a mand?", a: "Partly. It's a request, but it depends on your question too. The goal is for them to ask when nobody has prompted them." },
    { q: "What is an example of an intraverbal?", a: "Finishing \"Twinkle, twinkle, little…\", answering \"What's your name?\" or telling someone about the weekend. The words respond to other words, not to an object in view." },
    { q: "Do verbal operants apply to children who don't speak?", a: "Yes. Verbal behaviour covers any communication that works through another person, including signs, pictures and speech devices." },
  ],
  sources: ["ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["functional-communication-training", "natural-environment-teaching", "vb-mapp-ablls-afls", "motivating-operations"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
