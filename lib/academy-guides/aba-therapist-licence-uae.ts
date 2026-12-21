import type { Guide } from "./types";

// Credential vs licence, emirate by emirate. Only what the regulators' own
// documents say: the April 2025 PQR (p.117), DHCR's allied health guidance
// (4.5, 4.6) and Abu Dhabi DCD's 2025 standards (9.5). Dubai's CDA criteria
// aren't quoted: its resolution couldn't be opened, so readers are sent to CDA.

export const guide: Guide = {
  slug: "aba-therapist-licence-uae",
  category: "Careers and training",
  title: "Do ABA therapists need a licence in Dubai, Abu Dhabi and the UAE?",
  metaTitle: "Do ABA Therapists Need a Licence in Dubai and the UAE?",
  description:
    "Which UAE regulators license behaviour analysts and therapists, the degrees and hours they ask for, and why an IBT or ABAT certificate isn't a licence.",
  keywords: ["ABA therapist license Dubai", "DHA license behavior therapist", "CDA license behaviour analyst", "DOH ABA therapist license", "BCBA license UAE", "ABA license Abu Dhabi", "behaviour analyst licence UAE"],
  answer:
    "Often, yes. UAE regulators list job titles such as Applied Behavioral Analyst, Assistant Applied Behavior Analyst and Behavior Therapy Technician, each with its own degree and experience rules. Which regulator applies depends on the emirate and the type of workplace. An IBT, ABAT or RBT certificate shows your training. It isn't a licence, and it doesn't replace one.",
  keyFacts: [
    { label: "National standard", value: "The Unified Healthcare Professional Qualification Requirements (PQR), April 2025" },
    { label: "Dubai", value: "Dubai Health Authority (DHA) for health, Community Development Authority (CDA) for social care" },
    { label: "Abu Dhabi", value: "Department of Health (DOH), and the Department of Community Development (DCD) for social care, ABA included" },
    { label: "Healthcare City", value: "Its own regulator, DHCR, with its own list" },
    { label: "Who applies", value: "Ask your employer first. The workplace decides which licence you need" },
  ],
  sections: [
    {
      id: "credential-vs-licence",
      heading: "What's the difference between a credential and a licence?",
      blocks: [
        { type: "p", text: "A credential comes from a professional board and says you met its training standard. A licence comes from a government regulator and says you may practise a job, in a place. You can hold one without the other." },
        {
          type: "table",
          caption: "Credential or licence?",
          head: ["", "Credential", "Licence"],
          rows: [
            ["Examples", "IBT, IBA, ABAT, QBA, RBT, BCBA", "DHA, DOH, MOHAP, DHCR, CDA or DCD licence"],
            ["Issued by", "An international board", "A UAE authority"],
            ["Looks at", "Training, supervised hours, an exam", "Degree, experience, verified documents and sometimes a credential"],
            ["Valid in", "Wherever it's recognised", "That authority's area"],
          ],
        },
      ],
    },
    {
      id: "national-rules",
      heading: "What does the national standard ask for?",
      blocks: [
        { type: "p", text: "The PQR is shared by the Ministry of Health and Prevention, the health authorities of Abu Dhabi and Dubai, and Sharjah Health Authority. Its April 2025 edition lists three behaviour roles." },
        {
          type: "table",
          caption: "Behaviour roles in the UAE's PQR, April 2025",
          head: ["Title", "Qualification", "Experience"],
          rows: [
            ["Applied Behavioral Analyst", "Master's in behavioural analysis or equivalent, and a proficiency test from an accredited professional association", "2 years after qualifying, or 1,500 hours of supervised training"],
            ["Assistant Applied Behavior Analyst", "Bachelor's or diploma in ABA or equivalent, and the same kind of proficiency test", "2 years after qualifying, or 1,500 hours of supervised training"],
            ["Behavior Therapy Technician", "Bachelor's or diploma in a related field", "2 years after qualifying"],
          ],
        },
        { type: "p", text: "The PQR doesn't name IBT, ABAT or RBT. The technician title asks for a diploma or degree and two years of work, so a 40-hour course on its own won't meet it." },
      ],
    },
    {
      id: "dubai",
      heading: "Who licenses ABA therapists in Dubai?",
      blocks: [
        { type: "p", text: "It depends where you work. DHA licenses health professionals across most of Dubai. These behaviour roles sit in the PQR's social work section, where a note says DHA doesn't license social workers and sends applicants in those specialties to the CDA. So ask your employer which licence its staff hold, and check with the [CDA](https://cda.gov.ae/) before you apply." },
        { type: "p", text: "Dubai Healthcare City is a free zone with its own regulator. Its published guidance has two behaviour titles:" },
        {
          type: "table",
          caption: "Behaviour roles in Dubai Healthcare City Regulator's guidance",
          head: ["Title", "Qualification", "Experience"],
          rows: [
            ["Behavior Analyst", "BCBA certification, or a behaviour analysis exam it names, or a master's in ABA or a related field", "2 years as a behaviour analyst"],
            ["Behavior Analyst Technician", "RBT certification, or a bachelor's in behavioural sciences, psychology, nursing or education plus 20 hours of task-list training", "2 years as a behaviour technician"],
          ],
        },
        { type: "p", text: "It also asks for a current licence or registration, a certificate of good standing from the last six months, and proof of English if you didn't study in it. It says no licensing exam is needed for either title. The guidance dates from 2020, so confirm it's current." },
      ],
    },
    {
      id: "abu-dhabi",
      heading: "Who licenses ABA professionals in Abu Dhabi?",
      blocks: [
        { type: "p", text: "The Department of Community Development licenses social care professionals, and Applied Behaviour Analyst is one of its professions. Its 2025 standards set these levels:" },
        {
          type: "table",
          caption: "ABA licences from Abu Dhabi's Department of Community Development",
          head: ["Licence", "Qualification", "Training"],
          rows: [
            ["Applied Behaviour Analyst", "Master's in ABA and a proficiency test from an accredited professional association", "1,500 supervised hours"],
            ["Assistant Behaviour Analyst", "Bachelor's or diploma in ABA and the same kind of test", "1,500 supervised hours"],
            ["Provisional licence", "The degree, before the hours are complete", "Work under a licensed analyst's supervision"],
          ],
        },
        { type: "p", text: "A licence lasts 24 months and needs 20 hours of professional development a year. The provisional licence can be renewed only once. If the job is in a hospital or clinic, ask the employer whether it needs a DOH licence instead." },
      ],
    },
    {
      id: "schools",
      heading: "Do shadow teachers and LSAs need a licence?",
      blocks: [
        { type: "p", text: "Not a health licence, in anything we found from the regulators. LSAs work under school rules. In Abu Dhabi, ADEK's staff policy lists the shadow teacher as an Individual Assistant and adds \"relevant valid licenses as announced by ADEK, if applicable\". [Shadow teacher qualifications in the UAE](/guides/shadow-teacher-qualifications-uae) covers it." },
      ],
    },
    {
      id: "what-to-do",
      heading: "What should you do before you apply for a job?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Ask which licence the role needs", body: "Name the job title, the emirate and the workplace. Ask whether the employer sponsors the application and pays the fees." },
            { title: "Check your degree first", body: "It decides which title you can apply for. A credential can add to a degree, but it rarely replaces one." },
            { title: "Get your documents in order", body: "Expect to need attested degree certificates, dated experience letters and, if you've been licensed elsewhere, a certificate of good standing." },
            { title: "Keep building the credential", body: "The analyst and assistant titles ask for a test from a professional association, which is where credentials come in. [The ABA career path](/guides/aba-career-path-uae) shows the order." },
          ],
        },
        { type: "p", text: "Rules change, and these documents are revised every few years. Treat this page as a map, and get the final answer in writing from the authority." },
      ],
    },
  ],
  faqs: [
    { q: "Can I work as an ABA therapist in Dubai with only an IBT?", a: "It depends on the employer and the role. The IBT shows you've met IBAO's training standard, but no UAE regulator's list we read names it as enough for a licence. Ask the employer which licence the job needs before you accept." },
    { q: "Is a BCBA automatically licensed in the UAE?", a: "No. A BCBA still applies for a licence from the authority that covers the workplace. The certification can count towards it: Dubai Healthcare City's guidance names BCBA as one way to qualify." },
    { q: "Does DHA license behaviour therapists?", a: "The April 2025 PQR lists behaviour titles in its social work section, and a note there says DHA doesn't license social workers and directs applicants in those specialties to the CDA. Check your own case with DHA or the CDA." },
    { q: "Can I use my Dubai licence in Abu Dhabi?", a: "Don't assume so. Each authority licenses for its own area. The PQR has a section on recognition between the health authorities, so ask the new authority what it accepts." },
    { q: "Do I need a licence to give ABA therapy at home?", a: "Working in a home doesn't remove the need for one. Ask the company that employs you, or the authority in your emirate if you're thinking of working for yourself." },
  ],
  sources: ["uaePqr", "dcdStandards", "dhcrAllied", "adekStaff"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "iba-training"],
  relatedGuides: ["aba-career-path-uae", "iba-vs-bcba-vs-qba", "shadow-teacher-qualifications-uae", "aba-therapist-interview-questions"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
