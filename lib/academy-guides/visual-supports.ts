import type { Guide } from "./types";

// Visual supports: NCAEP 2020, pp.29 and 139 (65 studies).

export const guide: Guide = {
  slug: "visual-supports",
  category: "Teaching skills",
  title: "Visual supports: schedules, first-then boards and timers that get used",
  metaTitle: "Visual Supports: Schedules, First-Then Boards, Timers",
  description:
    "Which visual support to use for transitions, waiting, routines and rules, how to introduce one so the child uses it, and mistakes that turn it into wallpaper.",
  keywords: ["visual supports autism", "visual schedule", "first then board", "visual timer classroom", "visual timetable SEN", "visual supports classroom", "picture schedule"],
  answer:
    "Visual supports are pictures, objects, words or timers that show a learner what's happening, what to do or how long is left. Common ones are visual timetables, first-then boards, step lists and countdown timers. Spoken instructions disappear, while a picture stays. Pick one for a specific problem, teach the child to use it, and keep it for as long as it helps.",
  keyFacts: [
    { label: "\"What's next?\"", value: "Visual timetable" },
    { label: "\"I don't want to\"", value: "First-then board" },
    { label: "\"How long?\"", value: "Visual timer" },
    { label: "\"How do I do it?\"", value: "Step list" },
    { label: "Evidence", value: "One of 28 evidence-based practices in the 2020 NCAEP review, from 65 studies" },
  ],
  sections: [
    {
      id: "choose",
      heading: "Which visual support should you use?",
      blocks: [
        {
          type: "table",
          caption: "Match the support to the problem",
          head: ["What you see", "Try", "How it looks"],
          rows: [
            ["Upset at every change of activity", "Timetable", "Pictures in order, removed or turned over when done"],
            ["Refuses the first task", "First-then board", "\"First: spelling. Then: Lego.\""],
            ["Asks \"is it finished?\" every minute", "Visual timer", "A coloured disc that shrinks, or a sand timer"],
            ["Forgets steps in a routine", "Step list", "Four photos by the coat peg"],
            ["Can't say what's wrong", "Choice or feelings card", "\"Too loud\", \"Break\", \"Help\""],
          ],
        },
        { type: "p", text: "Start from the problem. A beautiful timetable for a child who already copes with changes is a waste of laminating." },
      ],
    },
    {
      id: "level",
      heading: "Should you use objects, photos, symbols or words?",
      blocks: [
        { type: "p", text: "Whatever they understand on a bad day. For some that's a real object, such as a swimming bag to mean swimming. Others use photos, symbols or a written list. An older pupil who can read may prefer a list on a phone, which looks like everyone else's." },
        { type: "p", text: "Test it: hold up the picture and see whether they go to the right place without words." },
      ],
    },
    {
      id: "teach-it",
      heading: "How do you teach a child to use a visual timetable?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Start with two pictures", body: "Now and next. A full day on the first morning is just decoration." },
            { title: "Put something good in it", body: "If every picture is work, the timetable means bad news." },
            { title: "Point, don't explain", body: "Walk him to it, point, and let him take the picture. Your voice shouldn't be the instruction." },
            { title: "Show that it's finished", body: "He puts the picture in a \"done\" pocket. That small action tells him it's over." },
            { title: "Add changes on purpose", body: "Once it's working, swap in a surprise he'll like. Then a neutral one. He learns that the timetable can change and still be trusted." },
          ],
        },
      ],
    },
    {
      id: "mistakes",
      heading: "Why do visual supports stop working?",
      blocks: [
        {
          type: "list",
          items: [
            "It's on the wall and nobody touches it.",
            "It says swimming, but swimming was cancelled. Trust goes quickly.",
            "\"First work, then iPad\", and the iPad never comes.",
            "It's taken away as a punishment, or because he's \"doing so well\".",
            "Only the LSA uses it. When she's off sick, so is the timetable.",
          ],
        },
        { type: "p", text: "Keep them for as long as they're useful. Most adults have a calendar, a to-do list and a map on their phone, and nobody tries to fade those." },
      ],
    },
  ],
  faqs: [
    { q: "What is a first-then board?", a: "A two-part board that shows what happens now and what comes straight after, usually something the child likes. Keep the \"first\" short, and always deliver the \"then\"." },
    { q: "Do visual supports stop children from learning to talk?", a: "They're there to support understanding and communication, and many programmes use pictures alongside speech. If you're unsure for a particular child, ask their speech and language therapist." },
    { q: "Are visual supports only for autistic children?", a: "No. They help anyone who finds spoken instructions hard to hold on to, including children with ADHD, language difficulties or a new school language." },
    { q: "Where can I find symbols?", a: "Phone photos of real places and objects are free and often clearer than symbols. Ask your school whether it already has a symbol programme, so everyone uses the same pictures." },
  ],
  sources: ["ncaep"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["antecedent-strategies", "token-economy", "task-analysis-and-chaining", "shadow-teacher-training-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
