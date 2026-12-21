import type { Guide } from "./types";

// The reference page: each IBT requirement as IBAO's current handbook (version
// 5) states it, and a checklist. Every figure is from CREDENTIALS and
// IBT_CONTENT_AREAS (lib/academy-facts.ts), apart from our own coursework fee
// and hours. The content-area descriptions are plain summaries, not IBAO's text.

export const guide: Guide = {
  slug: "ibt-requirements",
  category: "IBT",
  title: "IBT requirements in 2026: coursework, supervised practice, exam and fee",
  metaTitle: "IBT Requirements 2026: Coursework, Hours, Exam, Fee",
  description:
    "IBAO's IBT requirements, checked December 2026: 40-hour training, 300 supervised hours, who can supervise, the 75-question exam, renewal and US$120 fee.",
  keywords: [
    "IBT requirements",
    "IBAO IBT requirements 2026",
    "IBT supervision hours",
    "IBT exam fee",
    "IBT 40 hour training",
    "IBT eligibility",
    "IBT Addition",
    "IBT requirements UAE",
  ],
  answer:
    "For the IBT (International Behavior Therapist), IBAO, the International Behavior Analysis Organization, asks for a 40-hour training covering its seven content areas, from an Approved Content Provider it recognises; 300 hours of supervised practice with 10 hours of supervision; two skills tests; 4 hours of continuing education; and a 75-question online exam. You need a high school diploma or equivalent. Registration costs US$120, exam included.",
  keyFacts: [
    { label: "Coursework", value: "40 hours across IBAO's seven content areas, from an IBAO-recognised Approved Content Provider" },
    { label: "Supervised practice", value: "300 hours, with 10 hours of supervision, 2 skills tests and 4 hours of continuing education" },
    { label: "Supervisor", value: "Must meet IBAO's requirements; BCBA, IBA and QBA are among the accepted credentials" },
    { label: "Exam", value: "75 questions, 2 hours, online with virtual proctoring" },
    { label: "Fees", value: "US$120 to register, exam included · IBT Addition: US$69" },
    { label: "Checked", value: "December 2026, against IBAO's IBT page and IBT Handbook (version 5)" },
  ],
  sections: [
    {
      id: "at-a-glance",
      heading: "What are the IBT requirements?",
      blocks: [
        {
          type: "p",
          text: "IBAO, the International Behavior Analysis Organization, asks IBT candidates to complete a 40-hour training, log 300 hours of supervised practice and pass its online exam. Its credentials are international and open to people living in the UAE, so these are the requirements you work to here. The table sums up each one from IBAO's own pages, checked in December 2026.",
        },
        {
          type: "table",
          caption: "IBAO's IBT requirements at a glance",
          head: ["Requirement", "What IBAO asks for"],
          rows: [
            ["Eligibility", "High school diploma or regional equivalent, and a signed ethics agreement"],
            ["Coursework", "A 40-hour training covering seven content areas, from an IBAO-recognised Approved Content Provider"],
            ["Supervised practice", "300 hours, with 1 hour of supervision for every 30"],
            ["Skills tests", "Two Candidate Skills Tests, on different skills, at 80% accuracy or better"],
            ["Continuing education", "4 hours before you qualify: 1 ethics, 1 cultural diversity, 2 ABA topics"],
            ["Supervisor", "Must meet IBAO's supervisor requirements; accepted credentials include BCBA, IBA and QBA"],
            ["Exam", "75 multiple-choice or true/false questions, 2 hours, proctored online"],
            ["Fee", "US$120 to register, exam included"],
            ["Already certified", "The IBT Addition, US$69, for people who already hold a behaviour-analysis certification"],
            ["Staying certified", "8 hours of continuing education, at 4 a year, and at least 1 hour of supervision a month"],
          ],
        },
        {
          type: "p",
          text: "The sources are IBAO's International Behavior Therapist page and its [IBT Handbook](https://theibao.com/documents/ibt-handbook?language=English) (version 5), which is newer than the 2021 requirements PDF still online. New to the credential? Start with [what an IBT is and does](/guides/what-is-ibt).",
        },
      ],
    },
    {
      id: "coursework",
      heading: "What must the 40-hour training cover?",
      blocks: [
        {
          type: "p",
          text: "It must cover IBAO's seven content areas and come from a provider IBAO recognises as an Approved Content Provider. IBAO says the training typically takes 2 to 10 weeks, which works out at 20 hours a week at the quick end (40 ÷ 2) and 4 hours a week at the slow end (40 ÷ 10).",
        },
        {
          type: "table",
          caption: "IBAO's seven IBT content areas",
          head: ["Content area", "What it covers"],
          rows: [
            ["Disabilities", "The developmental disabilities and support needs you're likely to meet, and how they can affect learning"],
            ["Behavioural basics", "The core principles of applied behaviour analysis (ABA) that every programme rests on"],
            ["Data collection", "Recording behaviour and progress accurately, so the analyst can judge what's working"],
            ["Assistance in assessment procedures", "Helping a supervising analyst with assessments, without running them yourself"],
            ["Teaching skills", "Practical methods for teaching new skills, step by step"],
            ["Challenging behaviours", "Understanding behaviour that harms or gets in the way, and responding to it under the supervisor's plan"],
            ["Professionalism", "Ethical, professional conduct with learners, families and colleagues"],
          ],
        },
        {
          type: "p",
          text: "A course that covers these topics isn't necessarily one IBAO accepts, so ask any provider, us included, whether IBAO recognises it, and confirm with IBAO. Our [IBT Training](/courses/ibt-training) is a 40-hour online course, live or recorded, taught by a practising behaviour analyst (BCBA, IBA or QBA), for AED 1,499.",
        },
      ],
    },
    {
      id: "supervised-practice",
      heading: "What are the supervised practice requirements?",
      blocks: [
        {
          type: "p",
          text: "IBAO asks for 300 hours of supervised practice, with an hour of supervision in every 30, from a supervisor who meets its requirements. The hours only count once you've registered and both signed the Supervision Agreement. BCBA, IBA and QBA are among the credentials accepted.",
        },
        {
          type: "table",
          caption: "Supervisor credentials named in IBAO's IBT requirements",
          head: ["Credential", "Full name", "Issued by"],
          rows: [
            ["BCBA", "Board Certified Behavior Analyst", "BACB, the Behavior Analyst Certification Board"],
            ["IBA", "International Behavior Analyst", "IBAO"],
            ["QBA", "Qualified Behavior Analyst", "QABA, the Qualified Applied Behavior Analysis Credentialing Board"],
          ],
        },
        {
          type: "p",
          text: "All ten supervision hours can be online, and up to five can be in a group of five or fewer. [How the 300 hours work](/guides/ibt-supervised-practice-hours) covers who else can supervise, the forms and how long it takes.",
        },
      ],
    },
    {
      id: "exam-and-fee",
      heading: "What is the IBT exam, and what does it cost?",
      blocks: [
        {
          type: "p",
          text: "It's 75 multiple-choice or true/false questions in 2 hours, taken online with virtual proctoring. Registering with IBAO costs US$120, and the exam is included. [The IBT exam guide](/guides/ibt-exam) covers what's in it and how to prepare.",
        },
        {
          type: "p",
          text: "The US$120 covers IBAO's side only. You pay your coursework provider for the 40 hours (AED 1,499 with us) and your supervisor for supervision, at a fee that varies from one supervisor to the next. If you already hold a behaviour-analysis certification, the IBT Addition, covered next, is US$69.",
        },
      ],
    },
    {
      id: "ibt-addition",
      heading: "What is the IBT Addition?",
      blocks: [
        {
          type: "p",
          text: "The IBT Addition is IBAO's application for people who already hold a behaviour-analysis certification and want the IBT as well. It costs US$69, compared with US$120 for standard registration.",
        },
        {
          type: "p",
          text: "IBAO decides which certifications qualify and what you need to send, so check your own case with IBAO before you apply. These lists change: from 1 October 2025 IBAO narrowed which certifications qualify for its separate IBA Addition. Don't rely on older advice for either.",
        },
      ],
    },
    {
      id: "renewal",
      heading: "What do you have to do to stay an IBT?",
      blocks: [
        {
          type: "p",
          text: "Keep learning and stay supervised. IBAO asks for 8 hours of continuing education, at 4 a year, and at least 1 hour of supervision every month for as long as you practise.",
        },
        {
          type: "list",
          items: [
            "Continuing education: 2 hours of ethics, 2 of cultural diversity and awareness, and 4 on ABA topics.",
            "Supervision: 1 hour a month is the minimum. IBAO recommends an hour for every 4 to 5 hours of practice when you're new, learning a skill or taking on a new learner.",
            "Dormancy: two calendar months without supervision, or without a registered supervisor, makes your account dormant. You can't provide ABA services or renew until it's put right.",
          ],
        },
        {
          type: "p",
          text: "One thing IBAO's handbook doesn't give is the exam's pass mark, and it doesn't state a minimum age either. If anyone quotes you one, ask where it comes from.",
        },
      ],
    },
    {
      id: "checklist",
      heading: "Have you covered every IBT requirement? A checklist",
      blocks: [
        {
          type: "p",
          text: "You have when every line below is ticked, from IBAO's rules and your coursework provider through to the exam and renewal. If a line is unclear, settle it with IBAO or your supervisor before moving on.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Read IBAO's current IBT page and handbook, and check you have a high school diploma or equivalent.",
            "Confirm with IBAO that your coursework provider is an Approved Content Provider it recognises.",
            "Register with IBAO (US$120, exam included) and sign the ethics agreement.",
            "Sign the Supervision Agreement with a supervisor who meets IBAO's requirements, before you count any hours.",
            "Complete the 40-hour training across all seven content areas, and keep your certificate.",
            "Log 300 hours of supervised practice and 10 of supervision, and pass two Candidate Skills Tests.",
            "Complete 4 hours of continuing education.",
            "Pass IBAO's online exam, then keep up your monthly supervision and continuing education.",
          ],
        },
        {
          type: "p",
          text: "For the practical side, from choosing a provider and finding a supervisor to the timeline and total cost, see [how to become an IBT in the UAE](/guides/how-to-become-an-ibt-in-the-uae).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How many hours do you need for the IBT?",
      a: "340 hours in all: 40 hours of training plus 300 hours of supervised practice (40 + 300 = 340). The 4 hours of continuing education, two skills tests and the exam come on top.",
    },
    {
      q: "How much is the IBT exam fee?",
      a: "US$120, paid to IBAO, covers registration and the exam together. If you already hold a behaviour-analysis certification, the IBT Addition is US$69. Coursework and supervision are paid for separately.",
    },
    {
      q: "Does any 40-hour course count towards the IBT?",
      a: "No. IBAO's requirements ask for a 40-hour training that covers its seven content areas and comes from an Approved Content Provider IBAO recognises. Check a provider's standing with IBAO before you pay, especially for a course designed for another credential.",
    },
    {
      q: "Can a BCBA in the UAE supervise my IBT hours?",
      a: "IBAO lists BCBA among the credentials it accepts for supervising IBT candidates, alongside IBA and QBA. The BACB hasn't accepted new applicants living in the UAE since 1 January 2023, but it says people already certified keep their certification for now. Check with IBAO that your supervisor meets its full criteria.",
    },
    {
      q: "Do I need to renew the IBT?",
      a: "Yes. IBAO's handbook asks for 8 hours of continuing education, at 4 a year, and at least 1 hour of supervision a month. An account with no supervision for two calendar months goes dormant, and a dormant IBT can't renew or practise.",
    },
    {
      q: "Have IBAO's IBT requirements changed recently?",
      a: "Some details have. The current IBT Handbook (version 5) limits group supervision to five people and asks for at least an hour of supervision a month once you're certified, where the 2021 document asked for an hour in every 40. Re-check IBAO's own pages before you register.",
    },
  ],
  sources: ["ibaoIbt", "ibaoIbtHandbook", "ibaoIbtRequirements", "ibaoIba", "ibaoIbaRequirements", "ibaoOct2025", "qabaQba", "bacbInternational"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["ibt-supervised-practice-hours", "ibt-exam", "keep-ibt-or-abat-active", "how-to-become-an-ibt-in-the-uae", "ibt-training-syllabus"],
  published: "2026-11-12",
  updated: "2026-12-21",
};
