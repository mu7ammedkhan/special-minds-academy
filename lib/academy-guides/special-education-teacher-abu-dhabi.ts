import type { Guide } from "./types";

// Inclusion teacher and head of inclusion. ADEK School Staff Eligibility Policy
// v1.3 (September 2024): p.4 language and licences, p.7 inclusion teacher, p.11
// head of inclusion, p.12 support roles. Dubai: no KHDA minimum we could confirm.

export const guide: Guide = {
  slug: "special-education-teacher-abu-dhabi",
  category: "Careers and training",
  title: "From LSA to inclusion teacher or SENCo: the qualifications Abu Dhabi asks for",
  metaTitle: "Inclusion Teacher and SENCo Requirements, Abu Dhabi",
  description:
    "What ADEK requires of inclusion teachers and heads of inclusion (SENCos) in Abu Dhabi private schools, and how to get there from an LSA or class teacher job.",
  keywords: ["special education teacher requirements UAE", "inclusion teacher Abu Dhabi", "SENCo qualifications UAE", "head of inclusion requirements", "how to become a SEN teacher Dubai", "ADEK inclusion teacher"],
  answer:
    "In Abu Dhabi private schools, an inclusion teacher needs a bachelor's degree. It can be in special education, or in another subject with a special education diploma and a year of experience. Class teachers can add a training course instead. A head of inclusion, also called a SENCo, needs that background plus two to three years of experience. Dubai schools set out theirs in the job advert.",
  keyFacts: [
    { label: "Inclusion teacher", value: "Bachelor's degree, plus special education study or training" },
    { label: "Head of inclusion", value: "2 years as an inclusion teacher, or another listed route" },
    { label: "English", value: "IELTS 5.5 to 7, if you didn't study in English" },
    { label: "Source", value: "ADEK School Staff Eligibility Policy, version 1.3" },
  ],
  sections: [
    {
      id: "inclusion-teacher",
      heading: "What does an inclusion teacher need in Abu Dhabi?",
      blocks: [
        { type: "p", text: "ADEK describes the role as a teacher with a background in special education who teaches groups of students with additional needs and reports to the Head of Inclusion. You need to match one of three profiles:" },
        {
          type: "table",
          caption: "Three ways to qualify as an inclusion teacher",
          head: ["Route", "Degree", "What else"],
          rows: [
            ["1. Special education graduate", "Bachelor's in special education or a related subject", "Nothing more listed"],
            ["2. Class or subject teacher", "Whatever that teaching role requires", "A professional development course in special education"],
            ["3. Career changer", "Bachelor's in any subject", "A special education diploma, and 1 year of teaching experience with students with additional needs"],
          ],
        },
        { type: "p", text: "If you didn't study in English, ADEK also asks for IELTS or an equivalent: 5.5 for other subjects taught in English, 6 for core subjects, and 7 to teach English itself." },
      ],
    },
    {
      id: "senco",
      heading: "What does a head of inclusion or SENCo need?",
      blocks: [
        {
          type: "table",
          caption: "Three ways to qualify as head of inclusion",
          head: ["Background", "What else"],
          rows: [
            ["Qualified as an inclusion teacher", "2 years as an inclusion teacher"],
            ["Qualified as a class or subject teacher", "The inclusion course ADEK asks for, and 3 years as a teacher"],
            ["A bachelor's degree in any subject", "2 years as another senior leader in inclusion, and the course within the first year"],
          ],
        },
        { type: "p", text: "It's a leadership job. You'll run the learning plans, manage assistants, meet parents, coordinate therapists and answer to the principal. If you mostly enjoy being with children, talk to a SENCo about how their week looks." },
      ],
    },
    {
      id: "from-lsa",
      heading: "How do you get there from an LSA job?",
      blocks: [
        { type: "p", text: "It depends on whether you have a degree." },
        {
          type: "steps",
          items: [
            { title: "No degree yet", body: "Look for a bachelor's you can do while you work, ideally in special or primary education. ADEK's teaching routes all start from a degree or a teaching qualification." },
            { title: "A degree in another subject", body: "Add a special education diploma, and count your year of experience. ADEK includes teaching support roles in its definition of teaching experience, so ask the school whether your LSA time qualifies." },
            { title: "Ask for more responsibility", body: "Run a small reading group, help write a learning plan, sit in on reviews." },
            { title: "Keep evidence", body: "Letters that show dates, hours and the kind of students you supported." },
          ],
        },
        { type: "p", text: "Before you pay for a diploma, send the school or ADEK its name and level, and ask if it counts. The policy asks for level 5 on the Emirates' qualifications framework (QFE 5)." },
      ],
    },
    {
      id: "dubai",
      heading: "What about Dubai?",
      blocks: [
        { type: "p", text: "Dubai's regulator, KHDA, introduced similar roles in 2019: an inclusion champion, a leader of provision, support teachers and learning support assistants. We couldn't confirm a published list of minimum qualifications, so we don't quote one. Read the adverts, and ask the school what it needs for KHDA approval." },
      ],
    },
  ],
  faqs: [
    { q: "Do I need a teaching licence to be an inclusion teacher?", a: "Some of ADEK's class and subject teacher routes accept a valid teaching licence as the extra qualification. Ask the school which profile you'd be appointed under, and what licence it expects." },
    { q: "Does an IBT or IBA help me become a SENCo?", a: "It isn't one of ADEK's listed routes. It's still useful, because behaviour, data and plans take up much of the job." },
    { q: "What does QFE 5 mean?", a: "It's a level on the Emirates' qualifications framework, equal to a diploma or associate degree. A bachelor's degree is QFE 7." },
    { q: "Is a SENCo the same as a head of inclusion?", a: "Yes, in ADEK's policy. It lists SENCo and coordinator titles as other names for the Head of Inclusion." },
  ],
  sources: ["adekStaff", "khdaRelease"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["shadow-teacher-qualifications-uae", "aba-career-path-uae", "from-teaching-to-aba", "how-to-read-an-iep"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
