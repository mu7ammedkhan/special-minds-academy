import type { Guide } from "./types";

// Job titles and who does what. Abu Dhabi: ADEK Inclusion Policy v1.3 (December
// 2025), definitions pp.3-5 and section 4.1 on p.9. Dubai: KHDA's January 2019
// press release (via Zawya). KHDA's own guide couldn't be opened in full, so it
// isn't quoted.

export const guide: Guide = {
  slug: "shadow-teacher-lsa-inclusion-assistant-difference",
  category: "Careers and training",
  title: "Shadow teacher, LSA, inclusion assistant, individual assistant: what's the difference?",
  metaTitle: "Shadow Teacher vs LSA vs Inclusion Assistant in the UAE",
  description:
    "What each support job title means in Dubai and Abu Dhabi, who pays, who you report to, and ADEK's rule on when a shadow teacher can enter the classroom.",
  keywords: ["shadow teacher vs LSA", "inclusion assistant vs individual assistant", "ADEK individual assistant", "ADEK inclusion policy shadow teacher", "who pays for shadow teacher Abu Dhabi", "inclusion assistant Abu Dhabi"],
  answer:
    "In Abu Dhabi, an Inclusion Assistant is appointed by the school and supports learning under a teacher's direction. An Individual Assistant, formerly called a shadow teacher, is paid for by parents and helps one child with personal care and other non-teaching needs. In Dubai, KHDA has used \"learning support assistant\" in place of \"shadow teacher\" since 2019. Many people still use the old name for all of them.",
  keyFacts: [
    { label: "Inclusion Assistant (Abu Dhabi)", value: "Appointed by the school, works under a teacher" },
    { label: "Individual Assistant (Abu Dhabi)", value: "Paid for by parents, for one child, non-teaching support" },
    { label: "LSA (Dubai)", value: "KHDA's 2019 replacement for the title \"shadow teacher\"" },
    { label: "Current ADEK policy", value: "School Inclusion Policy, version 1.3, December 2025" },
  ],
  sections: [
    {
      id: "abu-dhabi",
      heading: "What do the titles mean in Abu Dhabi?",
      blocks: [
        { type: "p", text: "ADEK's School Inclusion Policy covers private and charter schools, and it treats these as two different jobs:" },
        {
          type: "table",
          caption: "Two support roles in ADEK's policy",
          head: ["", "Inclusion Assistant", "Individual Assistant"],
          rows: [
            ["Former name", "None given in the policy", "Shadow teacher"],
            ["Who arranges it", "The school", "Parents, when the school asks and shows evidence"],
            ["Who pays", "The school", "The parents"],
            ["What it's for", "Support for the whole class, small groups or one student, toward learning plan targets", "Personal care and other non-teaching support for one student"],
            ["Works under", "A teacher", "Supports only that student, and must communicate with school staff"],
            ["In the classroom?", "Yes", "Waits outside, and comes in only when the teacher asks"],
          ],
        },
        { type: "p", text: "An Individual Assistant is for a student who needs one-to-one support for at least half of the school day. The policy also says they must be trained in the school's child protection procedures." },
      ],
    },
    {
      id: "younger-children",
      heading: "When must the school provide one-to-one support?",
      blocks: [
        { type: "p", text: "Version 1.3 of the policy added a rule for the youngest classes. From KG/Year 1 to Grade 2/Year 3, the school must appoint an Inclusion Assistant for each student of determination who needs Tier 3 support, the most intensive level. The school has to review one-to-one support at least once a year, and decide whether it should continue or change." },
        { type: "p", text: "For anyone looking for work, this matters: some posts that parents used to fund may now be school jobs, with a school contract. Ask when you apply." },
      ],
    },
    {
      id: "dubai",
      heading: "What do the titles mean in Dubai?",
      blocks: [
        { type: "p", text: "When KHDA launched its guide for inclusive schools in January 2019, it said the learning support assistant replaces the former shadow teacher. It described LSAs as trained to lower barriers to learning and help students take part. The change of name was also a change of idea: from shadowing a child to supporting learning." },
        { type: "p", text: "Families, agencies and job adverts still say \"shadow teacher\". Read the duties, whatever the title is." },
      ],
    },
    {
      id: "before-you-accept",
      heading: "What should you ask before accepting a role?",
      blocks: [
        {
          type: "list",
          items: [
            "Who is my employer: the school, an agency or the family?",
            "Who directs my work during the day?",
            "Will I be in the classroom, or called in when needed?",
            "Am I supporting learning, personal care, or both?",
            "What happens to my job if the child is absent, moves school or no longer needs me?",
            "Which training will I get, and who pays for it?",
          ],
        },
        { type: "p", text: "For the certificates each role needs, see [shadow teacher and LSA qualifications in the UAE](/guides/shadow-teacher-qualifications-uae)." },
      ],
    },
  ],
  faqs: [
    { q: "Can a shadow teacher stay in the classroom in Abu Dhabi?", a: "ADEK's policy says an Individual Assistant should be available outside the classroom and may enter to support their student only when the teacher asks. An Inclusion Assistant, appointed by the school, works in class under the teacher's direction." },
    { q: "Who pays for a shadow teacher in Abu Dhabi?", a: "ADEK defines Individual Assistants as funded by parents, and the school must give evidence and reasons when it asks for one. Inclusion Assistants are part of the school's own provision." },
    { q: "Is \"shadow teacher\" still an official title?", a: "Not in the documents we read. ADEK calls the role an Individual Assistant, and KHDA said in 2019 that the LSA replaces the shadow teacher. People still use the old name every day." },
    { q: "Which role is better for a career in special education?", a: "Any of them can be. A role that includes learning targets, notes and a teacher who gives you feedback will teach you more than one that is mostly care, so ask about the duties." },
  ],
  sources: ["adekInclusion", "adekStaff", "khdaRelease"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["shadow-teacher-qualifications-uae", "shadow-teacher-training-uae", "lsa-daily-routine", "aba-career-path-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
