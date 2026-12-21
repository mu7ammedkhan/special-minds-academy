import type { Guide } from "./types";

// Teachers moving into ABA. IBAO IBT Handbook v5 and IBA requirements; QABA QBA
// page; UAE PQR April 2025, p.117.

export const guide: Guide = {
  slug: "from-teaching-to-aba",
  category: "Careers and training",
  title: "From teacher to ABA therapist: what carries over and what's new",
  metaTitle: "Teacher to ABA Therapist: How to Change Career",
  description:
    "Thinking of leaving the classroom for ABA? What teachers already know, what feels strange at first, which credential to choose, and how to try it before you quit.",
  keywords: ["teacher to ABA therapist", "career change teacher UAE", "ABA for teachers", "teacher to behaviour analyst", "alternative careers for teachers Dubai", "ABA certification for teachers"],
  answer:
    "Teachers already have much of what ABA needs: planning, patience, clear instructions and calm with families. What's new is working one to one, recording data on almost everything, and following a plan someone else wrote. Start with the 40-hour IBT coursework while you're still teaching. With a degree, you can later move towards analyst level.",
  keyFacts: [
    { label: "Your advantage", value: "Experience with children, planning and parents" },
    { label: "New to learn", value: "Functions of behaviour, prompting, data and supervision" },
    { label: "First credential", value: "IBT: 40 hours of coursework, 300 supervised hours and an exam" },
    { label: "With a degree", value: "IBA with a bachelor's, QBA with a master's" },
  ],
  sections: [
    {
      id: "carries-over",
      heading: "What carries over from teaching?",
      blocks: [
        {
          type: "table",
          caption: "The same skill, under a different name",
          head: ["In your classroom", "In ABA"],
          rows: [
            ["Breaking a topic into steps", "Task analysis"],
            ["\"I do, we do, you do\"", "Prompting and fading"],
            ["Praise that says what was good", "Reinforcement"],
            ["Working out why he always acts up before maths", "Functions of behaviour"],
            ["Quick checks during a lesson", "Data collection"],
            ["Practising in different contexts", "Generalisation"],
          ],
        },
      ],
    },
    {
      id: "new",
      heading: "What will feel strange?",
      blocks: [
        {
          type: "list",
          items: [
            "You don't write the plan at first. After years of running your own class, following someone else's programme takes some getting used to.",
            "You count everything. \"He did really well today\" isn't data.",
            "You talk less. Teachers explain, and a technician often says four words and waits.",
            "Someone watches you work, regularly, and gives you feedback.",
            "Progress is smaller and easier to see. A child who asks for help for the first time can be the high point of a month.",
          ],
        },
        { type: "p", text: "Some teachers love the focus. Others miss the noise of a class. It's better to find out before you resign." },
      ],
    },
    {
      id: "route",
      heading: "Which route makes sense for a teacher?",
      blocks: [
        {
          type: "table",
          caption: "Options by what you hold",
          head: ["You have", "Start with", "Then"],
          rows: [
            ["A bachelor's degree", "IBT", "IBA, through IBAO's Experience route: 1,500 practice hours and 75 of supervision"],
            ["A master's in education, psychology or a related field", "IBT, or analyst coursework straight away", "IBA or QBA. The QBA needs 270 hours of coursework and 2,000 of fieldwork"],
            ["A teaching diploma", "IBT", "Check IBAO's rule on two years of post-secondary study for the IBA"],
          ],
        },
        { type: "p", text: "Think about licensing too. The UAE's national standard for a behaviour analyst asks for a master's in behaviour analysis or an equivalent, so a credential on a teaching degree may not be enough for a licensed post. [ABA licensing in the UAE](/guides/aba-therapist-licence-uae) explains it." },
      ],
    },
    {
      id: "try",
      heading: "How can you try ABA before you leave teaching?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Observe", body: "Ask the behaviour analyst or therapist who visits your school if you can watch a session." },
            { title: "Use it in class", body: "Pick one behaviour. Record what happens before and after it for a week, then change what comes before." },
            { title: "Do the coursework", body: "40 hours fits into evenings over a few weeks. It'll improve your teaching even if you stay." },
            { title: "Look at jobs in the middle", body: "Inclusion teacher, learning support lead or behaviour lead roles use both sets of skills, and keep school holidays." },
            { title: "Compare the whole package", body: "Hours, holidays, housing, flights and school fees. They matter as much as the salary." },
          ],
        },
        { type: "p", text: "If you can find a supervisor, ask whether ABA work in your own school could count toward your 300 hours. It has to match the IBT training content, and the agreement has to be signed first." },
      ],
    },
  ],
  faqs: [
    { q: "Do I lose my teaching career if I move to ABA?", a: "No. Keep your licence and references up to date. Schools value people who understand behaviour, and some teachers go back as heads of inclusion." },
    { q: "Will my teaching degree count for the IBA?", a: "IBAO's Experience route asks for a bachelor's degree or the regional equivalent of two years of post-secondary study. You still need its coursework, hours and exam." },
    { q: "Is ABA less stressful than teaching?", a: "It's different. There's less marking and there are smaller groups, but more physical work, travel between homes in some jobs, and hard moments one to one." },
    { q: "Can I use ABA in class without being certified?", a: "You can use good principles, such as clear instructions, reinforcement and prevention. For a plan for a serious behaviour, work with someone qualified." },
  ],
  sources: ["ibaoIbtHandbook", "ibaoIbaRequirements", "ibaoOct2025", "qabaQba", "uaePqr"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "iba-training"],
  relatedGuides: ["aba-career-path-uae", "iba-requirements", "special-education-teacher-abu-dhabi", "aba-work-settings"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
