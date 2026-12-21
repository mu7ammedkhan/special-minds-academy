import type { Guide } from "./types";

// What qualifications an LSA or shadow teacher needs. Abu Dhabi: ADEK's School
// Staff Eligibility Policy v1.3, Table 3 (p.12) and the QFE levels on p.3.
// Dubai: we found no published KHDA minimum we could open and confirm, and say
// so. The how-to-start guide is shadow-teacher-training-uae; this one is about
// eligibility.

export const guide: Guide = {
  slug: "shadow-teacher-qualifications-uae",
  category: "Careers and training",
  title: "What qualifications do you need to be a shadow teacher or LSA in the UAE?",
  metaTitle: "Shadow Teacher and LSA Qualifications in the UAE",
  description:
    "What Abu Dhabi's ADEK requires of shadow teachers and inclusion assistants, how it works in Dubai, and which certificates help you get hired as an LSA.",
  keywords: ["shadow teacher qualifications UAE", "LSA qualifications Dubai", "ADEK shadow teacher requirements", "inclusion assistant Abu Dhabi", "LSA requirements Dubai", "KHDA LSA requirements", "individual assistant ADEK"],
  answer:
    "In Abu Dhabi, ADEK sets the rule: a one-to-one shadow teacher, which it calls an Individual Assistant, needs a recommendation from the school's Head of Inclusion or a senior leader. An Inclusion Assistant who supports several students needs at least a secondary certificate, plus experience or training. In Dubai, ask the school, because each one sets out what it wants in its job advert.",
  keyFacts: [
    { label: "Abu Dhabi, one-to-one", value: "Recommendation by the Head of Inclusion or a senior leader" },
    { label: "Abu Dhabi, inclusion assistant", value: "Grade 12 certificate with 1 year's experience or 20 hours of training, or a higher special education certificate" },
    { label: "Dubai", value: "Ask the school. We found no published KHDA minimum we could confirm" },
    { label: "Degree needed?", value: "Not under ADEK's rules for these roles, but some schools ask for one" },
    { label: "Helps you stand out", value: "ABA or inclusion training, safeguarding, first aid and real experience with children" },
  ],
  sections: [
    {
      id: "abu-dhabi",
      heading: "What does ADEK require in Abu Dhabi?",
      blocks: [
        { type: "p", text: "ADEK's School Staff Eligibility Policy (version 1.3, September 2024) sets the minimum for private school staff. It separates three support roles that people often mix up:" },
        {
          type: "table",
          caption: "ADEK's minimum for teaching support roles",
          head: ["Role", "What they do", "Minimum"],
          rows: [
            ["Teacher Assistant", "Helps the teacher with the whole class", "Grade 12 certificate (QFE 4)"],
            ["Inclusion Assistant", "Helps teachers support students with additional learning needs", "One of: a QFE 5 certificate in special education; a Grade 12 certificate and 1 year's experience; or a Grade 12 certificate and 20 hours of training in the first year"],
            ["Individual Assistant (shadow teacher)", "Supports one student", "A recommendation from the Head of Inclusion or a senior leader"],
          ],
        },
        { type: "p", text: "QFE is the Emirates' scale of qualifications. Level 4 is a secondary school certificate and level 7 is a bachelor's degree. UAE nationals don't need the year of experience for the Inclusion Assistant role." },
        { type: "p", text: "The low minimum for shadow teachers puts the decision with the school. The Head of Inclusion has to be willing to put their name to you, so what you can show them matters more than a particular certificate." },
      ],
    },
    {
      id: "dubai",
      heading: "What about Dubai?",
      blocks: [
        { type: "p", text: "KHDA oversees private schools in Dubai and publishes guidance on inclusive education. We couldn't confirm a published minimum qualification for LSAs from its own documents, so we don't quote one. Be careful with websites that do, and ask them for the source." },
        { type: "p", text: "Go by the advert. Some Dubai schools accept a high school certificate with special needs training, and others want a bachelor's degree. If an agency or the family is hiring you, ask whether the school accepts outside LSAs, and what it needs to see before you start." },
      ],
    },
    {
      id: "certificates",
      heading: "Which certificates help you get hired?",
      blocks: [
        { type: "p", text: "The ones that match what you'll do all day. A head of inclusion wants to know you can follow a plan, manage a hard moment and write a clear note." },
        {
          type: "table",
          caption: "Training that helps, and what it shows",
          head: ["Training", "What it shows a school"],
          rows: [
            ["ABA training, such as the 40-hour IBT coursework", "You understand prompting, reinforcement, behaviour plans and data"],
            ["A special or inclusive education certificate", "You know the main needs, and how support works in a classroom"],
            ["Safeguarding or child protection", "You know what to do when something worries you"],
            ["Paediatric first aid", "You can act in an emergency"],
          ],
        },
        { type: "p", text: "ADEK's 20 hours can be in-house or external training. If you take an outside course to meet it, check with the school that it will count, before you pay." },
      ],
    },
    {
      id: "documents",
      heading: "Which documents should you have ready?",
      blocks: [
        { type: "p", text: "Schools check people who work with children carefully. Having these ready can save you weeks:" },
        {
          type: "list",
          items: [
            "Your highest certificate, attested if it's from abroad",
            "Training certificates that show the hours and the date",
            "Police clearance from the UAE and from other countries you've lived in",
            "Two references, one from your current or latest employer",
            "Passport, visa and Emirates ID copies",
            "A one-page summary of the children you've supported and what you did, without names",
          ],
        },
      ],
    },
    {
      id: "no-experience",
      heading: "How do you qualify with no experience?",
      blocks: [
        { type: "p", text: "Get close to the work, then train. Nursery work, after-school clubs, holiday camps and volunteering all give you something real to talk about. After that, a course gives you the language and the method." },
        { type: "p", text: "[Shadow teacher and LSA training in the UAE](/guides/shadow-teacher-training-uae) goes through the first steps, and [interview questions for ABA therapists and LSAs](/guides/aba-therapist-interview-questions) helps you prepare for the meeting." },
      ],
    },
  ],
  faqs: [
    { q: "Can I be a shadow teacher in Abu Dhabi without a degree?", a: "Yes, under ADEK's staff eligibility policy. A one-to-one Individual Assistant needs a recommendation from the school's Head of Inclusion or a senior leader. The school can still ask for more." },
    { q: "Is there an official shadow teacher licence in Dubai?", a: "We didn't find one in the regulators' documents we read. Schools approve the people who work on their site, so ask the inclusion team what they need from you." },
    { q: "What is the difference between an inclusion assistant and a shadow teacher?", a: "In ADEK's policy, an Inclusion Assistant helps teachers support students with additional needs in general. A shadow teacher, or Individual Assistant, works one to one with a single student." },
    { q: "Does an IBT certificate qualify me as a shadow teacher?", a: "It isn't a requirement we've seen from a regulator, but it helps. It shows you've studied behaviour, prompting and data, which schools ask about." },
    { q: "Who pays the shadow teacher, the school or the parents?", a: "In Abu Dhabi, ADEK defines a one-to-one Individual Assistant as paid for by the parents, while Inclusion Assistants are appointed by the school. In Dubai it varies. Ask who your employer will be, because that decides your contract, visa and leave." },
  ],
  sources: ["adekStaff", "adekInclusion", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["shadow-teacher-training-uae", "shadow-teacher-lsa-inclusion-assistant-difference", "aba-therapist-interview-questions", "aba-therapist-licence-uae", "prompting-and-prompt-fading"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
