import type { Guide } from "./types";

// Prompting for trainees and LSAs. Definitions: NCAEP 2020 (p.29, prompting and
// time delay). Topics: IBAO's IBT Handbook v5, 5.7. Examples ours.

export const guide: Guide = {
  slug: "prompting-and-prompt-fading",
  category: "Teaching skills",
  title: "Prompting and prompt fading: how to help without creating dependence",
  metaTitle: "Prompting and Prompt Fading in ABA: A Practical Guide",
  description:
    "The types of prompt from physical to visual, most-to-least and least-to-most fading, time delay, and how LSAs and therapists avoid prompt dependence.",
  keywords: ["prompting in ABA", "prompt fading", "prompt hierarchy", "most to least prompting", "least to most prompting", "prompt dependence", "shadow teacher prompting"],
  answer:
    "A prompt is help you give so a learner can do something they can't yet do alone: a gesture, a word, a picture or a guiding hand. Prompt fading means taking that help away in planned steps, so the skill becomes theirs. Use the least help that works, wait before you step in, and reinforce independent attempts most.",
  keyFacts: [
    { label: "Purpose", value: "To get the right response, so it can be reinforced" },
    { label: "Types", value: "Physical, modelling, verbal, gestural, positional and visual" },
    { label: "Fading methods", value: "Most-to-least, least-to-most and time delay" },
    { label: "Evidence", value: "Prompting had the most studies (140) of the 28 practices in the 2020 NCAEP autism review" },
    { label: "Main risk", value: "Prompt dependence: the learner waits for you" },
  ],
  sections: [
    {
      id: "types",
      heading: "What are the types of prompt?",
      blocks: [
        { type: "p", text: "They run from a lot of help to very little. Here they are for one task, a pupil putting on his backpack at home time:" },
        {
          type: "table",
          caption: "Prompts from most to least help",
          head: ["Prompt", "What you do", "Watch out for"],
          rows: [
            ["Full physical", "Guide his arms through the straps", "Ask first, watch for discomfort, and only as the plan and school policy allow"],
            ["Partial physical", "Touch his elbow", "Easy to keep doing without noticing"],
            ["Model", "Put on your own bag while he watches", "He needs to be able to copy"],
            ["Verbal", "\"Put your bag on\"", "The hardest to fade, because we talk without thinking"],
            ["Gesture", "Point at the bag", "Look at the bag too, not at him"],
            ["Position", "Leave the bag beside his chair", "A quiet help that's easy to forget to remove"],
            ["Visual", "A picture of the bag on his going-home list", "Can stay for good. Adults use lists too"],
          ],
        },
      ],
    },
    {
      id: "fading",
      heading: "How do you fade prompts?",
      blocks: [
        { type: "p", text: "Decide how you'll take the help away before you give it. Three methods cover most plans:" },
        {
          type: "table",
          caption: "Three ways to fade prompts",
          head: ["Method", "How it works", "Good for"],
          rows: [
            ["Most-to-least", "Start with enough help to get it right, then reduce", "New skills, or learners who get upset by mistakes"],
            ["Least-to-most", "Let them try, then add help only if they need it", "Skills they can partly do"],
            ["Time delay", "Give the instruction, then wait a little longer each time before prompting", "Skills where the prompt is a word or a point"],
          ],
        },
        { type: "p", text: "Time delay is listed as an evidence-based practice of its own in the 2020 review. It suits classrooms well, because waiting looks natural and doesn't single the pupil out." },
      ],
    },
    {
      id: "errorless",
      heading: "What is errorless teaching?",
      blocks: [
        { type: "p", text: "It means prompting straight away so the learner gets it right from the first try, then fading. The other approach, trial and error, lets them attempt it and corrects mistakes. IBAO's IBT content covers both. Errorless teaching suits learners who give up after a mistake. For others, a small mistake and a quick correction is fine." },
      ],
    },
    {
      id: "avoid-dependence",
      heading: "How do you avoid prompt dependence?",
      blocks: [
        { type: "p", text: "Count to five before you help. Most prompt dependence is made by kind adults who step in too early." },
        {
          type: "steps",
          items: [
            { title: "Wait", body: "Give the instruction once, then count silently to five." },
            { title: "Use one prompt at a time", body: "Pointing, talking and touching together makes it impossible to know what helped, or what to fade." },
            { title: "Choose silent prompts", body: "A point or a picture is easier to remove than words." },
            { title: "Record the level", body: "Write \"gesture\" or \"independent\", not just a tick. It shows whether you're fading or stuck." },
            { title: "Celebrate independence", body: "Give the best reinforcement for what they do alone, even if it's untidy." },
            { title: "Move away", body: "Stand behind, then a metre off, then across the room. Your presence is a prompt too." },
          ],
        },
      ],
    },
    {
      id: "for-lsas",
      heading: "How does prompting work for a shadow teacher in class?",
      blocks: [
        { type: "p", text: "Your aim is for the pupil to respond to the teacher, not to you. When the teacher says \"books out\", don't repeat it. Wait, then point at the teacher or at a classmate's book. Now he's learning to follow the class." },
        {
          type: "list",
          items: [
            "Prompt from behind or beside, so you don't come between him and the teacher.",
            "Use what everyone uses: the board, the timetable, a friend.",
            "Agree with the teacher which moments you'll stay out of. Start with one a day.",
            "Tell the inclusion team what he now does alone. That's how you show the support is working.",
          ],
        },
        { type: "p", text: "For more on the role, read [shadow teacher and LSA training in the UAE](/guides/shadow-teacher-training-uae)." },
      ],
    },
  ],
  faqs: [
    { q: "What is the prompt hierarchy?", a: "A list of prompts in order of how much help they give, usually from full physical guidance to a visual or gesture. You move up or down it as the learner needs more or less help." },
    { q: "Which is better, most-to-least or least-to-most?", a: "It depends on the learner and the skill. Most-to-least prevents mistakes when something is new. Least-to-most gives more chances to be independent. The plan should say which to use." },
    { q: "Is a visual timetable a prompt?", a: "Yes, but it doesn't always need fading. If a picture list lets someone get through the day alone, it's a useful tool, like your own calendar." },
    { q: "What is the difference between prompting and reinforcement?", a: "A prompt comes before the response and helps it happen. Reinforcement comes after, and makes it more likely to happen again." },
    { q: "Should I use physical prompts?", a: "Only when the plan includes them, you've been shown how, and the child is comfortable. Never force. If they pull away, stop and use another prompt." },
  ],
  sources: ["ncaep", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["task-analysis-and-chaining", "modelling-and-video-modelling", "discrete-trial-training", "shadow-teacher-training-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
