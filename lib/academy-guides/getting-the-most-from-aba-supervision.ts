import type { Guide } from "./types";

// Supervision from the supervisee's side. IBAO IBT Handbook v5, sections 4-8 and
// 11.2.

export const guide: Guide = {
  slug: "getting-the-most-from-aba-supervision",
  category: "Careers and training",
  title: "How to get the most from ABA supervision: a guide for therapists",
  metaTitle: "ABA Supervision: How Therapists Get the Most From It",
  description:
    "What good ABA supervision looks like, what to bring to each meeting, how to take feedback, and what to do if your supervisor cancels, rushes or never watches.",
  keywords: ["ABA supervision", "ABA supervision meeting agenda", "RBT supervision tips", "IBT supervision", "good ABA supervisor", "behaviour therapist supervision"],
  answer:
    "Come with something specific: a graph, a short video or a moment you didn't handle well. Ask your supervisor to watch you work, not only talk about it. Leave with one thing to practise and a date to show it. Good supervision is regular, includes observation, and gives you feedback you can use in your next session.",
  keyFacts: [
    { label: "IBT candidates", value: "1 hour for every 30 hours of practice" },
    { label: "Certified IBTs", value: "At least 1 hour a month, and more is recommended" },
    { label: "Bring", value: "Data, one question and one thing that went wrong" },
    { label: "Leave with", value: "One skill to practise, and when you'll show it" },
  ],
  sections: [
    {
      id: "good",
      heading: "What does good supervision look like?",
      blocks: [
        {
          type: "table",
          caption: "Useful supervision, and the other kind",
          head: ["Useful", "Not so useful"],
          rows: [
            ["They watch you with a learner, live or on video", "You describe the session from memory"],
            ["\"Wait three seconds longer before you prompt\"", "\"Great job, keep it up\""],
            ["They show you, then you try it", "They tell you to read a chapter"],
            ["The plan changes because of your data", "Nobody opens the data"],
            ["Booked for the whole term", "Squeezed in when someone cancels"],
          ],
        },
        { type: "p", text: "IBAO's supervision form lists three methods: observation, video review and meeting. If all of yours are meetings, ask for one of the others." },
      ],
    },
    {
      id: "prepare",
      heading: "What should you bring to a supervision meeting?",
      blocks: [
        { type: "p", text: "Ten minutes of preparation changes the whole hour. Write three lines beforehand:" },
        {
          type: "list",
          items: [
            "Going well: \"Zayed asked for a break by himself four times this week.\"",
            "Stuck: \"He's been at 60% on colours for nine sessions. The graph is flat.\"",
            "Want to learn: \"I'm not sure I'm fading the gesture properly. Can you watch?\"",
          ],
        },
        { type: "p", text: "If you're an IBT candidate, check your hours as well. Supervision only counts when the agreement is signed and the form is completed for each meeting, so do the form the same day. [IBT supervised practice](/guides/ibt-supervised-practice-hours) explains the rules." },
      ],
    },
    {
      id: "feedback",
      heading: "How do you take feedback without getting defensive?",
      blocks: [
        { type: "p", text: "Everyone feels it, especially when someone's been watching. Write down the words, then say back what you heard: \"So I'm repeating the instruction before he's had time to answer.\" Ask to see it done. Then try it while they're still there." },
        { type: "p", text: "If you disagree, say what you saw. \"When I waited longer yesterday, he left the table\" is useful information. \"That won't work with him\" closes the conversation." },
      ],
    },
    {
      id: "problems",
      heading: "What if your supervision isn't good enough?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Ask for something specific", body: "\"Could you watch my first twenty minutes on Tuesday?\" is easier to say yes to than \"I need more support\"." },
            { title: "Put it in writing", body: "A friendly message with dates helps both of you, and shows a pattern if meetings keep being cancelled." },
            { title: "Speak to the person above", body: "Explain the effect on the learner and on your certification." },
            { title: "Change supervisor if you have to", body: "IBAO lets you have more than one. Each needs to be registered, with a signed agreement, before their hours count." },
          ],
        },
        { type: "p", text: "Never sign for supervision that didn't happen, and don't let anyone sign it for you. It's dishonest, and it leaves a learner without oversight." },
      ],
    },
  ],
  faqs: [
    { q: "Can a teacher or manager be my ABA supervisor?", a: "Only if they meet your board's requirements. They can still give you useful feedback, but those hours won't count toward certification." },
    { q: "Is group supervision worthwhile?", a: "Yes, you learn from other people's cases. For IBT candidates, no more than 5 of the 10 hours can be in a group, and groups can have up to 5 people." },
    { q: "Should I be paid for supervision time?", a: "Ask your employer before you start. If supervision is part of the job, it's reasonable to expect it to happen in working hours." },
    { q: "How do I find a supervisor in the UAE?", a: "Start with your employer, then behaviour analysts at centres and schools. Ask about their credential, how they observe, how often you'd meet, and the fee." },
  ],
  sources: ["ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["ibt-supervised-practice-hours", "keep-ibt-or-abat-active", "aba-graphs", "aba-therapist-burnout"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
