import type { Guide } from "./types";

// A day in the life of an LSA. EEF Deployment of Teaching Assistants (2025) for
// how support should sit alongside the teacher.

export const guide: Guide = {
  slug: "lsa-daily-routine",
  category: "Supporting children in class",
  title: "What does an LSA do all day? A typical school day, hour by hour",
  metaTitle: "What Does an LSA Do All Day? A Typical School Day",
  description:
    "A realistic hour-by-hour look at a learning support assistant's day in a UAE school: arrival, lessons, playtime, lunch, notes, and the parts nobody mentions.",
  keywords: ["what does an LSA do", "learning support assistant daily routine", "LSA duties", "shadow teacher daily routine", "LSA job description", "learning support assistant responsibilities"],
  answer:
    "A learning support assistant (LSA) helps a child settle on arrival, follow lessons, cope with changes, join in at playtime and pack up at home time. In between, they check the plan with the teacher, prepare materials and write short notes. The aim is for the child to do as much as possible without them.",
  keyFacts: [
    { label: "Busiest moments", value: "Arrival, changes between activities, playtime and home time" },
    { label: "Works under", value: "The class teacher and the head of inclusion" },
    { label: "Paperwork", value: "Short daily notes, and data on the child's targets" },
    { label: "Main aim", value: "The child needs you a little less each term" },
  ],
  sections: [
    {
      id: "timetable",
      heading: "What does a typical day look like?",
      blocks: [
        { type: "p", text: "Schools differ, and so do children. This is an example for a six-year-old with one-to-one support:" },
        {
          type: "table",
          caption: "An example school day",
          head: ["Time", "What's happening", "What you do"],
          rows: [
            ["7:15", "Before the children arrive", "Ask the teacher what's planned and what has changed. Set up the visual timetable"],
            ["7:40", "Arrival", "Greet, let the child unpack, and notice what kind of morning it has been"],
            ["8:00", "First lesson", "Sit nearby, not beside. Repeat a key instruction if it's needed, then wait"],
            ["9:45", "Snack and playtime", "Help a game get going, then step back"],
            ["10:15", "Second lesson", "Break the task into parts. Offer a planned break"],
            ["12:00", "Lunch", "Support opening boxes, sitting with others and coping with the noise"],
            ["13:00", "Specialist lesson, such as PE or music", "Warn about the change early, and brief the specialist teacher"],
            ["14:15", "Home time", "Pack with a list, and hand over calmly"],
            ["14:30", "After the children leave", "Write notes, and tell the teacher the one thing they need to know"],
          ],
        },
      ],
    },
    {
      id: "in-lessons",
      heading: "What do you do during a lesson?",
      blocks: [
        { type: "p", text: "Less than most people expect. You watch, wait, and help when the child is stuck. If you talk through the whole lesson, the child has two voices to follow and usually loses both." },
        { type: "p", text: "The Education Endowment Foundation's guidance says assistants should add to what the teacher does, not replace it, and that pupils who struggle most should get at least as much of the teacher's time as anyone else. So one useful job is making it easy for the teacher to come over: \"He's ready to show you his first sentence.\"" },
      ],
    },
    {
      id: "unseen",
      heading: "Which parts of the job do people not expect?",
      blocks: [
        {
          type: "list",
          items: [
            "How much standing back there is. Doing nothing on purpose is a skill.",
            "How much depends on five-minute conversations with the teacher.",
            "Being asked about the child by other parents at the gate. You can't answer.",
            "Supporting the rest of the table, so your child isn't the only one with an adult.",
            "Some days are hard, and the next morning you both start again.",
          ],
        },
      ],
    },
    {
      id: "good-day",
      heading: "How do you know it was a good day?",
      blocks: [
        { type: "p", text: "Look for one thing the child did without you that they needed help with last month. Hanging up a bag counts, and so does asking a classmate for a pencil. Write it down, because those small lines become the evidence at the next review." },
        { type: "p", text: "If this sounds like work you'd enjoy, [shadow teacher and LSA training in the UAE](/guides/shadow-teacher-training-uae) explains how to start." },
      ],
    },
  ],
  faqs: [
    { q: "What are an LSA's working hours in the UAE?", a: "They usually follow the school day, with some time before and after. Hours, breaks and holiday pay are set by your contract, so ask who employs you and get it in writing." },
    { q: "Does an LSA teach the child?", a: "The teacher is responsible for teaching. An LSA helps the child take part in that teaching, and may practise set targets under the teacher's direction." },
    { q: "Does an LSA stay with the child at lunch and playtime?", a: "Often, because those are hard parts of the day. The plan should say how close you need to be, and when you can step back." },
    { q: "Is being an LSA stressful?", a: "It can be, mostly when the plan is unclear or you have no one to ask. A clear routine, a teacher who talks to you and short breaks make a big difference." },
  ],
  sources: ["eefTa"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["first-week-as-an-lsa", "working-with-the-class-teacher", "one-to-one-support-and-independence", "shadow-teacher-training-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
