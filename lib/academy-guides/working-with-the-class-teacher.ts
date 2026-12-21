import type { Guide } from "./types";

// LSA and teacher as a team. EEF Deployment of Teaching Assistants (2025),
// recommendation 1; ADEK Inclusion Policy v1.3 on who directs the work.

export const guide: Guide = {
  slug: "working-with-the-class-teacher",
  category: "Supporting children in class",
  title: "Working with the class teacher: how LSAs and teachers become a team",
  metaTitle: "LSA and Teacher Teamwork: How to Work Together",
  description:
    "How a learning support assistant and a class teacher share the work: the five-minute daily check-in, who does what, and how to raise a problem politely.",
  keywords: ["LSA and teacher relationship", "teaching assistant and teacher working together", "LSA communication with teacher", "teacher TA partnership", "shadow teacher class teacher"],
  answer:
    "The teacher is responsible for every child's learning, including the one you support. Your job is to help that teaching reach the child. Agree who does what, talk for five minutes a day, and share what you see. When something isn't working, bring what you noticed and a suggestion, in private and on the same day.",
  keyFacts: [
    { label: "Responsible for learning", value: "The class teacher, for every pupil" },
    { label: "Your daily minimum", value: "Five minutes together, before or after class" },
    { label: "Ask for", value: "The lesson aim, the hard part and your role" },
    { label: "Give back", value: "What the child did alone, and where they got stuck" },
  ],
  sections: [
    {
      id: "who-does-what",
      heading: "Who is responsible for what?",
      blocks: [
        {
          type: "table",
          caption: "A clear split of the work",
          head: ["Teacher", "Both", "LSA"],
          rows: [
            ["Plans the lesson and sets the task", "Agree how to adapt it", "Prepares the adapted materials"],
            ["Teaches the child directly", "Use the same words and rules", "Supports practice after the teaching"],
            ["Judges progress and reports it", "Look at the notes together", "Records what happened"],
            ["Leads on behaviour in the class", "Follow the same plan", "Carries out the plan with the child"],
            ["Talks to parents about progress", "Agree what gets said", "Passes on messages as agreed"],
          ],
        },
        { type: "p", text: "The Education Endowment Foundation puts it simply: assistants should supplement the teacher, not replace them, and the teacher keeps responsibility for all pupils. ADEK's policy for Abu Dhabi says much the same, with Inclusion Assistants working under the direction of a teacher." },
      ],
    },
    {
      id: "five-minutes",
      heading: "What should you cover in five minutes?",
      blocks: [
        {
          type: "list",
          items: [
            "What should the class know by the end of this lesson?",
            "Which part will be hardest for him?",
            "What's good enough for him today?",
            "Where do you want me at the start, and when should I move away?",
            "Yesterday he managed the first two alone and got stuck on the third.",
          ],
        },
        { type: "p", text: "No time to talk? Use a shared notebook or a sticky note on the plan. One line each way is better than a long message nobody reads." },
      ],
    },
    {
      id: "problems",
      heading: "How do you raise a problem with a teacher?",
      blocks: [
        {
          type: "table",
          caption: "Same problem, two ways to say it",
          head: ["Hard to hear", "Easier to act on"],
          rows: [
            ["\"The work is too difficult for him.\"", "\"He can say the answer but can't write it. Could I write it down for him today?\""],
            ["\"You never tell me what's happening.\"", "\"If I see the plan the night before, I can have his version ready.\""],
            ["\"She ignores him.\"", "\"He worked well when you sat with him on Monday. Could we do that twice a week?\""],
          ],
        },
        { type: "p", text: "Talk in private, never in front of the class or parents. If nothing changes after two or three tries, ask the head of inclusion to join a short meeting." },
      ],
    },
    {
      id: "disagree",
      heading: "What if you disagree with how a child is treated?",
      blocks: [
        { type: "p", text: "If it's about teaching style, share what you've seen and accept that the teacher decides. If it's about a child's safety or dignity, that's different. Follow the school's child protection procedure, and don't wait for a good moment. [Child protection for LSAs in the UAE](/guides/child-protection-for-lsas-uae) explains who to tell." },
      ],
    },
  ],
  faqs: [
    { q: "What if the teacher leaves the child entirely to me?", a: "It's common, and often well meant. Ask for small, specific things: ten minutes with the child on Tuesday, or a look at one piece of work. If it continues, tell the head of inclusion." },
    { q: "Can an LSA discipline other children in the class?", a: "Follow the school's behaviour policy and ask the teacher what they expect. Reminding a child of a class rule is usually fine. Sanctions are normally for the teacher." },
    { q: "Should an LSA attend planning meetings?", a: "It helps a lot, even for ten minutes. If your hours don't allow it, ask for the weekly plan in advance." },
    { q: "What if the teacher and the parents want different things?", a: "Don't carry messages between them. Let both know that the head of inclusion should bring everyone together, then follow the plan that's agreed." },
  ],
  sources: ["eefTa", "adekInclusion"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["one-to-one-support-and-independence", "talking-to-parents-as-an-lsa", "adapting-classwork", "first-week-as-an-lsa"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
