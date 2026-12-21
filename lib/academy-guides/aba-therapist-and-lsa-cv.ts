import type { Guide } from "./types";

// CV guide. Practical advice; ADEK staff policy for the minimums and vetting line
// in the Student Protection Policy.

export const guide: Guide = {
  slug: "aba-therapist-and-lsa-cv",
  category: "Careers and training",
  title: "How to write a CV for an ABA therapist or LSA job, with examples",
  metaTitle: "ABA Therapist and LSA CV: Examples That Work",
  description:
    "What to put on a CV for ABA therapist, LSA and shadow teacher jobs in the UAE: a clear layout, before-and-after bullet points, and help if you're new.",
  keywords: ["ABA therapist CV", "LSA CV example", "shadow teacher CV", "learning support assistant CV UAE", "ABA therapist resume Dubai", "teaching assistant CV no experience"],
  answer:
    "Keep it to one or two pages, and put what the reader needs first: the role you want, your credential, your visa status and when you can start. Then describe what you did with children, using ages, settings and results. Leave out names and anything that could identify a child. Change the top third for each job you apply for.",
  keyFacts: [
    { label: "Length", value: "One page if you're new, two at most" },
    { label: "Top third", value: "Role, credential, location, visa status, start date" },
    { label: "Strongest lines", value: "What you did, with whom, and what changed" },
    { label: "Never include", value: "A child's name, photo or school file" },
  ],
  sections: [
    {
      id: "layout",
      heading: "What order should your CV follow?",
      blocks: [
        {
          type: "table",
          caption: "A layout that works",
          head: ["Section", "What to write"],
          rows: [
            ["Heading", "Name, phone, email, area you live in, visa status, notice period"],
            ["Two-line profile", "Role, years, age group and one strength"],
            ["Credentials", "IBT, ABAT or course name, issuer, date. Say \"in progress\" if it is"],
            ["Experience", "Newest first, three to five bullet points each"],
            ["Skills", "The ones in the advert that you really have"],
            ["Education", "Highest qualification, and whether it's attested"],
            ["Languages", "How well you speak each one"],
            ["References", "\"Available on request\" is fine"],
          ],
        },
        { type: "p", text: "Example profile: \"Learning support assistant with three years in Dubai primary schools, supporting children aged 5 to 9 with autism and ADHD. 40-hour ABA coursework completed; supervised practice in progress.\"" },
      ],
    },
    {
      id: "bullets",
      heading: "How do you write strong bullet points?",
      blocks: [
        { type: "p", text: "Say what you did, who it was for and what changed. Numbers help, as long as they're true." },
        {
          type: "table",
          caption: "Before and after",
          head: ["Before", "After"],
          rows: [
            ["\"Responsible for a child with autism\"", "\"Supported a 6-year-old autistic pupil in a class of 24, following the school's learning plan\""],
            ["\"Helped with behaviour\"", "\"Followed a behaviour plan and recorded data daily; leaving the classroom fell from most days to about once a week\""],
            ["\"Good communication skills\"", "\"Wrote a daily note for the teacher and met the inclusion lead every week\""],
            ["\"Did ABA\"", "\"Ran discrete trial and play-based sessions for three learners under a behaviour analyst's supervision\""],
          ],
        },
        { type: "p", text: "Only claim what you can explain. An interviewer will pick one line and ask you to walk through it." },
      ],
    },
    {
      id: "no-experience",
      heading: "What if you have no experience?",
      blocks: [
        { type: "p", text: "Use what you do have. Babysitting, tutoring, coaching, community classes, camps, or caring for a brother or sister with additional needs all show patience and responsibility. Give each one a line with ages and dates." },
        { type: "p", text: "Then show that you've started. A completed course, a first aid certificate and two days of observation in a nursery say more than \"passionate about children\". In Abu Dhabi, an Inclusion Assistant without experience can qualify with a secondary certificate and 20 hours of training in the first year. [LSA qualifications in the UAE](/guides/shadow-teacher-qualifications-uae) has the detail." },
      ],
    },
    {
      id: "mistakes",
      heading: "What gets a CV rejected?",
      blocks: [
        {
          type: "list",
          items: [
            "Calling yourself certified when you've only finished the coursework. Boards have public directories, and employers check.",
            "Gaps with no explanation. \"2023 to 2024: family care\" is enough.",
            "A child's name, or details that let a reader work out who it is.",
            "One CV sent to fifty employers, with another school's name in it.",
            "An email address you made when you were fourteen.",
          ],
        },
        { type: "p", text: "Schools check people who work with children, so expect to be asked for police clearance and references. [The documents guide](/guides/documents-to-work-with-children-uae) lists what to prepare." },
      ],
    },
  ],
  faqs: [
    { q: "Should I put a photo on my CV in the UAE?", a: "It's common here, but you don't have to unless the employer asks. If you do, use a plain, recent headshot." },
    { q: "Do I need a cover letter?", a: "A short one helps. Three or four sentences: the role, why this age group or school, your most relevant experience, and when you can start." },
    { q: "Should I put my expected salary on my CV?", a: "Not usually. Wait until you know the hours, duties and benefits. If a form asks, give a range you've thought about." },
    { q: "How do I list IBT training I haven't finished?", a: "Be exact: \"IBT coursework, 40 hours, completed March 2027. Supervised practice: 120 of 300 hours.\" That's honest, and it shows progress." },
  ],
  sources: ["adekStaff", "adekProtection"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["aba-therapist-interview-questions", "documents-to-work-with-children-uae", "aba-job-offer-uae-checklist", "shadow-teacher-qualifications-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
