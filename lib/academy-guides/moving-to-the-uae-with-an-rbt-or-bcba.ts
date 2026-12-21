import type { Guide } from "./types";

// People already certified abroad who are moving to the UAE. IBAO IBT and IBA
// pages (Addition fees); IBAO October 2025 update; BACB international FAQ; UAE
// PQR April 2025, p.117; u.ae on attestation.

export const guide: Guide = {
  slug: "moving-to-the-uae-with-an-rbt-or-bcba",
  category: "Careers and training",
  title: "Moving to the UAE with an RBT, BCaBA or BCBA: what to do before you fly",
  metaTitle: "Moving to the UAE as an RBT or BCBA: A Checklist",
  description:
    "Already certified in ABA and moving to Dubai or Abu Dhabi? What happens to your BACB credential, which licence you may need, and what to do before you travel.",
  keywords: ["RBT moving to Dubai", "BCBA jobs Dubai", "BCBA moving to UAE", "transfer RBT to IBT", "IBT Addition", "IBA Addition", "ABA jobs UAE expat"],
  answer:
    "Keep your current certification active, ask your new employer which UAE licence the role needs, and get your degree attested before you travel. The BACB doesn't accept new applications from people living in the UAE, so finish anything you're part way through first. You can also add an international credential: IBAO's IBT Addition costs US$69 and its IBA Addition US$99.",
  keyFacts: [
    { label: "Your BACB credential", value: "Stays valid for now. New applications from UAE residents aren't accepted" },
    { label: "IBT Addition", value: "US$69, for people already certified in behaviour analysis" },
    { label: "IBA Addition", value: "US$99, for certified analysts who qualify" },
    { label: "Before you fly", value: "Attested degree, experience letters, good standing certificate, police clearance" },
  ],
  sections: [
    {
      id: "bacb",
      heading: "What happens to your BACB certification?",
      blocks: [
        { type: "p", text: "Since 1 January 2023, the BACB has only taken new certification applications from people living in its authorised countries, and the UAE isn't one. If you already hold an RBT, BCaBA or BCBA, it says you can keep it for now, as long as you follow its rules. [Can I become an RBT or BCBA in the UAE?](/guides/can-i-become-an-rbt-or-bcba-in-the-uae) has the detail." },
        { type: "p", text: "Two situations need care. If you're an RBT planning to move up to BCaBA or BCBA, that's a new application, so check where you need to live when you apply. And if your certification lapses here, you may not be able to start again from the UAE." },
      ],
    },
    {
      id: "additions",
      heading: "Should you add an IBAO credential?",
      blocks: [
        { type: "p", text: "It gives you a certification that doesn't depend on where you live. IBAO's \"Addition\" is for people who are already certified in behaviour analysis. You apply and show proof of the certification you hold." },
        {
          type: "table",
          caption: "IBAO's Additions",
          head: ["You hold", "Look at", "Fee"],
          rows: [
            ["A technician-level certification, such as RBT", "IBT Addition. Ask IBAO to confirm yours counts", "US$69"],
            ["BCBA", "IBA Addition", "US$99"],
            ["BCaBA or QBA", "The full IBA route. Since 1 October 2025 neither qualifies for the IBA Addition on its own", "US$299 to register"],
          ],
        },
      ],
    },
    {
      id: "licence",
      heading: "Will you need a UAE licence?",
      blocks: [
        { type: "p", text: "For many jobs, yes, and your certificate isn't enough by itself. The national standard for health professionals lists an Applied Behavioral Analyst, with a master's in behaviour analysis, a proficiency test from a professional association and either two years of experience or 1,500 supervised hours. A Behavior Therapy Technician needs a related bachelor's degree or diploma and two years of experience." },
        { type: "p", text: "So an experienced RBT without a diploma or degree may find that the technician title is closed to them, while a school role is open. Ask the employer which title they'll use for you. [ABA licensing in the UAE](/guides/aba-therapist-licence-uae) covers each authority." },
      ],
    },
    {
      id: "checklist",
      heading: "What should you do before you travel?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Get the licence title in writing", body: "Ask who applies, who pays, and whether you can work while it's being processed." },
            { title: "Attest your degree", body: "Start with the foreign ministry in the country that issued it, then the UAE embassy there. It's much harder from Dubai." },
            { title: "Collect proof of experience", body: "Letters with dates, hours, job title and duties, signed and on headed paper." },
            { title: "Ask for a good standing certificate", body: "Some regulators want one from the last six months, so don't get it too early." },
            { title: "Order a police clearance", body: "From each country you've lived in recently. Schools and centres will ask." },
            { title: "Arrange supervision", body: "Know who will supervise you from your first week, so your certification doesn't lapse." },
          ],
        },
        { type: "p", text: "Don't start work on a visit visa. The UAE prohibits it, whether or not you're paid. [What to check in a UAE job offer](/guides/aba-job-offer-uae-checklist) covers the contract." },
      ],
    },
  ],
  faqs: [
    { q: "Do UAE employers recognise the RBT and BCBA?", a: "Many do, and some adverts ask for them by name. Recognition by an employer is separate from a licence, so ask about both." },
    { q: "Can I supervise RBTs from the UAE as a BCBA?", a: "Follow the BACB's current supervision rules, and check them before you agree. You can also be listed as a supervisor for IBT candidates, if you register with IBAO and meet its requirements." },
    { q: "Will I need Arabic?", a: "Many schools and centres work in English. Arabic is a real advantage with families, and some roles ask for it." },
    { q: "Is ABA in the UAE different from the US or UK?", a: "The science is the same. Expect several languages in one session, families from many cultures, nannies and drivers in the daily routine, and different rules on insurance and licensing." },
  ],
  sources: ["bacbInternational", "ibaoIbt", "ibaoIba", "ibaoOct2025", "uaePqr", "uaePreparing"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "iba-training"],
  relatedGuides: ["can-i-become-an-rbt-or-bcba-in-the-uae", "aba-therapist-licence-uae", "documents-to-work-with-children-uae", "aba-job-offer-uae-checklist"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
