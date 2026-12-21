import type { Guide } from "./types";

// Psychology graduates. UAE PQR April 2025, p.117; IBAO IBA requirements; QABA QBA
// page; ADEK Staff Eligibility v1.3.

export const guide: Guide = {
  slug: "psychology-degree-jobs-in-aba",
  category: "Careers and training",
  title: "Psychology graduate in the UAE? How to start a career working with children",
  metaTitle: "Psychology Graduate Jobs in the UAE: Starting in ABA",
  description:
    "What a psychology degree lets you do in the UAE, why you can't call yourself a psychologist yet, and how ABA, school support or further study can start you off.",
  keywords: ["psychology graduate jobs UAE", "jobs with psychology degree Dubai", "psychology degree ABA therapist", "BSc psychology jobs Abu Dhabi", "assistant psychologist UAE", "psychology fresh graduate Dubai"],
  answer:
    "A bachelor's degree in psychology is a good start for ABA, learning support and inclusion work, but it doesn't make you a licensed psychologist. The quickest way to get experience with children is as an LSA or a trainee ABA therapist. Your degree also counts later: it can lead towards IBAO's analyst credential, inclusion teaching or a master's in a licensed profession.",
  keyFacts: [
    { label: "Ready now", value: "LSA, inclusion assistant, trainee ABA therapist" },
    { label: "With 2 years' experience", value: "The UAE's Behavior Therapy Technician title asks for a related degree or diploma" },
    { label: "Longer term", value: "Behaviour analyst, inclusion teacher, speech therapist, psychologist" },
    { label: "Not yet", value: "Calling yourself a psychologist or therapist without the licence" },
  ],
  sections: [
    {
      id: "now",
      heading: "Which jobs can you apply for now?",
      blocks: [
        {
          type: "table",
          caption: "First jobs for a psychology graduate",
          head: ["Job", "What you'd do", "What helps you get it"],
          rows: [
            ["LSA or inclusion assistant", "Support one child or a small group in school", "Any time spent with children, and a short course"],
            ["Trainee ABA therapist", "Run sessions under a behaviour analyst", "40-hour coursework, started or finished"],
            ["Nursery assistant", "Play, routines and early development", "Patience, first aid"],
            ["Centre coordinator", "Scheduling, families, records", "Organisation, languages"],
          ],
        },
        { type: "p", text: "Be ready to explain your degree in practical terms. \"I studied learning theory\" is a start. \"I observed a nursery class for my dissertation and recorded how children joined in\" gets a conversation going." },
      ],
    },
    {
      id: "advantage",
      heading: "What does your degree give you in ABA?",
      blocks: [
        { type: "p", text: "You've already met reinforcement, extinction and research methods, so the theory in a 40-hour course will be familiar. What you probably haven't done is use it with a tired four-year-old. That's what supervised practice is for." },
        { type: "p", text: "Your degree can also matter for licensing. The UAE's national standard lists a Behavior Therapy Technician with a bachelor's or diploma in a related field and two years of experience. Whether psychology fits, and whether the job needs that licence, is for the employer and authority to confirm. A 40-hour certificate alone doesn't meet it." },
      ],
    },
    {
      id: "paths",
      heading: "Where can you go from there?",
      blocks: [
        {
          type: "list",
          items: [
            "Behaviour analyst. IBAO's Experience route to the IBA accepts a bachelor's degree. QABA's QBA needs a master's in a related field, and names psychology.",
            "Speech and language therapist. The UAE accepts a bachelor's in psychology followed by a master's in speech-language pathology, and a year of experience.",
            "Inclusion teacher. In Abu Dhabi, any bachelor's degree with a special education diploma and a year of experience is one route.",
            "Psychologist. The licensed titles have their own degree rules, often postgraduate. Check the authority's current list before you choose a master's.",
          ],
        },
        { type: "p", text: "The master's decides the title, so check first. Send the authority the exact course name and university, and ask which profession it leads to." },
      ],
    },
    {
      id: "first-year",
      heading: "What should you do in your first year?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Months 1 to 2", body: "Finish a 40-hour course and a first aid certificate, and get your degree attested if it's from abroad." },
            { title: "Months 2 to 4", body: "Take a job with children every day and a supervisor who watches you. Choose that over a better title." },
            { title: "Months 4 to 9", body: "Log your supervised hours. Notice which part of the work you look forward to." },
            { title: "Months 9 to 12", body: "Sit your exam, then talk to people in two of the careers above before you apply for a master's." },
          ],
        },
        { type: "p", text: "[How to write a CV for ABA and LSA jobs](/guides/aba-therapist-and-lsa-cv) has examples for people with little experience." },
      ],
    },
  ],
  faqs: [
    { q: "Can I work as a psychologist in the UAE with a bachelor's degree?", a: "Don't assume so. Psychology is a licensed profession here, and each title has its own degree rules. Ask the health or social care authority in your emirate before you use the title." },
    { q: "Is ABA a good first job after a psychology degree?", a: "It's one of the few where you use learning theory every day. It's also physical and tiring, so observe a session before you decide." },
    { q: "Can I do IBT training while I'm still at university?", a: "Yes, if you have a high school diploma or equivalent. You'll still need 300 supervised hours, which are easier to get in a job or a long placement." },
    { q: "Do employers want experience for entry-level jobs?", a: "Many ask for it. Volunteering, camps, tutoring and placements count, so list them with dates and ages." },
  ],
  sources: ["uaePqr", "ibaoIbaRequirements", "qabaQba", "adekStaff", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["aba-career-path-uae", "aba-therapist-vs-speech-therapist-vs-ot", "aba-therapist-and-lsa-cv", "iba-requirements"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
