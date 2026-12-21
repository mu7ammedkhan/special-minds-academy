import type { Guide } from "./types";

// Career comparison. UAE Unified Healthcare Professional Qualification
// Requirements, April 2025: occupational therapy p.102, behaviour roles p.117,
// speech therapy p.118; ADEK Staff Eligibility v1.3 for inclusion teacher (p.7).

export const guide: Guide = {
  slug: "aba-therapist-vs-speech-therapist-vs-ot",
  category: "Careers and training",
  title: "ABA therapist, speech therapist, occupational therapist or special education teacher: which career?",
  metaTitle: "ABA, Speech or Occupational Therapist: Which Career?",
  description:
    "How ABA, speech therapy, occupational therapy and special education teaching differ as careers in the UAE: the work, the degree you need and the way in.",
  keywords: ["ABA therapist vs speech therapist", "ABA vs occupational therapy career", "careers working with autistic children", "speech therapist requirements UAE", "occupational therapist requirements UAE", "special needs careers Dubai"],
  answer:
    "Choose by the work you want to do and the study you can commit to. ABA has the quickest way in: a technician credential starts with 40 hours of training. Speech and occupational therapists need a degree in that subject before they can be licensed. Special education teachers need a bachelor's degree and teach groups. All four often support the same child.",
  keyFacts: [
    { label: "Fastest start", value: "ABA technician or LSA" },
    { label: "Speech therapist", value: "Degree in speech and language therapy, plus experience" },
    { label: "Occupational therapist", value: "Degree or diploma in occupational therapy, plus 2 years" },
    { label: "Inclusion teacher (Abu Dhabi)", value: "Bachelor's degree, with special education training" },
  ],
  sections: [
    {
      id: "compare",
      heading: "What does each job do?",
      blocks: [
        { type: "p", text: "Imagine a five-year-old who doesn't talk much, hates getting dressed and pushes other children. Each person would start in a different place." },
        {
          type: "table",
          caption: "Four jobs, one child",
          head: ["Role", "Main question", "A typical session"],
          rows: [
            ["ABA therapist", "What's he learning from what happens around him?", "Teaching him to ask for a turn instead of pushing, with data on every try"],
            ["Speech and language therapist", "How does he understand and communicate?", "Building words, sounds or a picture system, and coaching the adults"],
            ["Occupational therapist", "What gets in the way of daily activities?", "Buttons, scissors, sitting at a table, coping with textures and noise"],
            ["Special education or inclusion teacher", "How can he learn the curriculum?", "A small reading group, and adapted work for the class teacher"],
          ],
        },
      ],
    },
    {
      id: "requirements",
      heading: "What do you need to qualify in the UAE?",
      blocks: [
        { type: "p", text: "Speech and occupational therapists need a health licence. These are the national standards from April 2025, which the health authorities share. Each authority runs its own application, and Dubai Healthcare City has its own list." },
        {
          type: "table",
          caption: "Minimum study and experience",
          head: ["Role", "Study", "Experience"],
          rows: [
            ["Speech therapist", "Bachelor's in speech and language therapy", "2 years after qualifying"],
            ["Speech therapist, second route", "Bachelor's in communication, psychology or linguistics, plus a master's in speech-language pathology", "1 year after qualifying"],
            ["Occupational therapist", "Bachelor's or diploma in occupational therapy, at least 3 years long", "2 years after qualifying"],
            ["Behaviour analyst", "Master's in behaviour analysis, and a proficiency test", "2 years, or 1,500 supervised hours"],
            ["Behaviour therapy technician", "Bachelor's or diploma in a related field", "2 years after qualifying"],
            ["Inclusion teacher, Abu Dhabi", "Bachelor's in special education, or another degree plus a special education diploma", "None, or 1 year with the diploma route"],
          ],
        },
        { type: "p", text: "You'll also meet ABA technicians and LSAs in roles that don't need these licences, such as school support. Ask which title a job falls under. [ABA licensing in the UAE](/guides/aba-therapist-licence-uae) has more." },
      ],
    },
    {
      id: "choose",
      heading: "How do you choose?",
      blocks: [
        {
          type: "list",
          items: [
            "You want to start this year, and see if the work suits you: LSA or ABA technician.",
            "You love language and how people talk: speech therapy.",
            "You're practical, and enjoy working out how to make a task possible: occupational therapy.",
            "You want a classroom, colleagues and a timetable: inclusion teaching.",
            "You like data and patterns, and want to design programmes: ABA, up to analyst level.",
          ],
        },
        { type: "p", text: "Before you pay for a degree, spend a day with each. Many speech and occupational therapists started as teaching assistants, and it helped them decide." },
      ],
    },
    {
      id: "together",
      heading: "How do these professions work together?",
      blocks: [
        { type: "p", text: "Well, when they agree on the goals. The speech therapist chooses the communication system, and the ABA therapist and LSA make sure it's used forty times a day. Problems start when a child gets four plans that contradict each other. If you're the person who's with the child most, you'll often be the first to notice, so tell the team." },
        { type: "p", text: "Stay inside your own role. An IBT doesn't assess speech, and a speech therapist doesn't write behaviour plans unless they're trained to." },
      ],
    },
  ],
  faqs: [
    { q: "Can I become a speech therapist with an ABA certificate?", a: "No. You need a degree in speech and language therapy, or a master's in it after a related degree. ABA experience can help your application." },
    { q: "Is there a master's route into occupational therapy?", a: "Yes. The UAE standard accepts direct entry to a recognised programme that leads to a master's in occupational therapy. Check that the university is accredited." },
    { q: "Which of these jobs is paid best?", a: "Published UAE figures are too inconsistent for us to quote. In general, roles that need a degree and a licence are paid more than assistant roles." },
    { q: "Can one person hold two of these qualifications?", a: "Yes, and some do, such as a teacher with an IBA. You'd need to meet each profession's rules, and be clear about which role you're in." },
  ],
  sources: ["uaePqr", "adekStaff"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["aba-career-path-uae", "aba-therapist-licence-uae", "special-education-teacher-abu-dhabi", "psychology-degree-jobs-in-aba"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
