import type { Guide } from "./types";

// Home, school, nursery or centre. ADEK Inclusion v1.3 (Individual Assistant);
// IBAO handbook (supervision, dormancy). The rest is practical comparison.

export const guide: Guide = {
  slug: "aba-work-settings",
  category: "Careers and training",
  title: "Home, school, nursery or centre: which ABA job suits you?",
  metaTitle: "ABA Jobs at Home, School or a Centre: Which Suits You?",
  description:
    "What it's like to work in ABA in a family home, a school, a nursery or a therapy centre in the UAE: the good parts, the hard parts, and what to ask first.",
  keywords: ["home based ABA therapist", "ABA centre vs home", "school based ABA", "ABA therapist jobs Dubai", "ABA work environment", "ABA jobs UAE"],
  answer:
    "Centres suit people who are new, because supervisors and colleagues are close by. Schools suit people who like a timetable and a team. Homes give you real-life teaching and flexible hours, but you work alone and travel. Nurseries suit people who love play. Wherever you go, ask who supervises you, and how often they'll see you work.",
  keyFacts: [
    { label: "Best for beginners", value: "Usually a centre, or a school with a strong inclusion team" },
    { label: "Most independent", value: "Home programmes" },
    { label: "Steadiest hours", value: "Schools" },
    { label: "Ask everywhere", value: "Who supervises me, and how often do they watch?" },
  ],
  sections: [
    {
      id: "compare",
      heading: "How do the four settings compare?",
      blocks: [
        {
          type: "table",
          caption: "Four places to work",
          head: ["", "Good", "Hard"],
          rows: [
            ["Centre", "Help is next door, materials are ready, you see many learners", "Back-to-back sessions. Skills may not carry over to home"],
            ["School", "Real classmates and routines, regular hours", "You're a guest in someone's classroom, and plans change daily"],
            ["Home", "You teach skills where they're used, and get to know the family", "You're alone, you travel, and siblings join in"],
            ["Nursery", "Early start, learning through play", "Noise, illness and very short attention spans"],
          ],
        },
      ],
    },
    {
      id: "home",
      heading: "What's different about working in a home?",
      blocks: [
        { type: "p", text: "The kitchen is your classroom. You can teach a child to pour milk with their own cup, and that's hard to beat. You're also in someone's private space, with their rules, their guests and their bad days." },
        {
          type: "list",
          items: [
            "Agree where you'll work, who'll be home and what's off limits.",
            "Have a parent or another adult in the house, always.",
            "Bring your own data sheets and a few toys, and take them home again.",
            "Be friendly without becoming part of the family. It's harder than it sounds.",
            "Allow for traffic, and ask whether travel time is paid.",
          ],
        },
      ],
    },
    {
      id: "school",
      heading: "What's different about working in a school?",
      blocks: [
        { type: "p", text: "The teacher leads. You fit the programme around the lesson, not the other way round, and a session can disappear because of a fire drill or a book fair. You'll do well if you can find ten good minutes in a messy day." },
        { type: "p", text: "Check your status. In Abu Dhabi, a one-to-one assistant paid for by parents waits outside the classroom and comes in when the teacher asks, while an Inclusion Assistant employed by the school works in class. [The guide to job titles](/guides/shadow-teacher-lsa-inclusion-assistant-difference) explains the difference." },
      ],
    },
    {
      id: "decide",
      heading: "How do you decide?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Think about support first", body: "In your first year, being watched and corrected matters more than anything else on offer." },
            { title: "Ask for a trial day", body: "Watch how staff talk to children when things go wrong." },
            { title: "Look at the week", body: "Add up travel, gaps between sessions, evenings and Saturdays." },
            { title: "Ask who left, and why", body: "High staff turnover tells you something." },
            { title: "Plan to move", body: "Two settings in your first three years will teach you more than one." },
          ],
        },
        { type: "p", text: "For your certification, the setting matters less than the supervision. IBT hours can come from any of these if the work matches the training and a registered supervisor has signed the agreement." },
      ],
    },
  ],
  faqs: [
    { q: "Can I do IBT practice hours in a home programme?", a: "Yes, if a qualified supervisor is registered with you before you start and supervises as IBAO requires. Supervision can be done remotely." },
    { q: "Do centres hire people without experience?", a: "Some do, and train them. Look for a structured induction, shadowing before you work alone, and a named supervisor." },
    { q: "Is home-based ABA safe for therapists?", a: "It can be, with clear rules. Have another adult present, share your schedule with your employer, know who to call, and leave if you feel unsafe." },
    { q: "Do I need a car?", a: "For home programmes across a city, it helps a lot. For a school or centre on a metro or bus route, you may not." },
  ],
  sources: ["adekInclusion", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["aba-career-path-uae", "aba-job-offer-uae-checklist", "freelance-aba-therapist-uae", "lsa-daily-routine"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
