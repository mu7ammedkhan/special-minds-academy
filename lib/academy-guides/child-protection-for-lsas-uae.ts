import type { Guide } from "./types";

// Child protection for LSAs. Phone numbers: u.ae children's safety page (updated
// 1 October 2026) and ADEK Student Protection Policy v1.1 (sections 3.1-3.7 and
// Figure 1). Re-check the numbers whenever this page is touched.

export const guide: Guide = {
  slug: "child-protection-for-lsas-uae",
  category: "Supporting children in class",
  title: "Child protection for LSAs in the UAE: what to do if you're worried about a child",
  metaTitle: "Child Protection for LSAs in the UAE: Who to Tell",
  description:
    "What to do if you're worried about a child in a UAE school: who to tell, the 24-hour rule in Abu Dhabi, what to say if a child tells you, and official hotlines.",
  keywords: ["child protection UAE schools", "report child abuse UAE", "Wadeema's law teachers", "child protection hotline UAE 116111", "ADEK student protection policy", "safeguarding for LSA UAE"],
  answer:
    "If a child is in immediate danger, call the police on 999. Otherwise tell the school's child protection lead straight away, the same day, even if you aren't sure. In Abu Dhabi, school staff must report suspected maltreatment within 24 hours. Anyone in the UAE can report to the Ministry of Interior's child protection line on 116111. You don't need proof.",
  keyFacts: [
    { label: "Immediate danger", value: "Police, 999" },
    { label: "Ministry of Interior child protection", value: "116111, or the Hemayati app" },
    { label: "Ministry of Education child protection unit", value: "80085, or CPU@moe.gov.ae" },
    { label: "In school", value: "The child protection coordinator or lead, immediately" },
    { label: "Law", value: "Federal Law No. 3 of 2016, known as Wadeema's Law" },
  ],
  sections: [
    {
      id: "steps",
      heading: "What should you do if you're worried?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Make sure the child is safe now", body: "If there's immediate danger, call 999 and tell the principal." },
            { title: "Tell the child protection lead", body: "Go in person, that day. If they're away, find their deputy or the principal." },
            { title: "Write down the facts", body: "Date, time, what you saw, and the child's own words. Leave out your theories. Sign it." },
            { title: "Keep it confidential", body: "Don't discuss it with colleagues, other parents or the person you're worried about." },
            { title: "Follow up", body: "Ask whether it was reported. If you believe nothing has been done, you can report it yourself." },
          ],
        },
      ],
    },
    {
      id: "abu-dhabi",
      heading: "What are the rules in Abu Dhabi schools?",
      blocks: [
        { type: "p", text: "ADEK's Student Protection Policy applies to anyone who has regular or temporary contact with students as part of their work, so it includes assistants. Under Wadeema's Law, it says, they must report suspected maltreatment to ADEK's Child Protection Unit within 24 hours. It covers harm that happens inside or outside school." },
        { type: "p", text: "In practice, you tell the school's Child Protection Coordinator immediately, and they complete the online safety concern form. If you can't reach them, or telling them wouldn't be in the child's interest, you can report directly to ADEK's unit or the Family Care Authority on 800444. The policy says people who report must be protected and not penalised." },
      ],
    },
    {
      id: "child-tells",
      heading: "What should you say if a child tells you something?",
      blocks: [
        {
          type: "table",
          caption: "Words that help, and words that don't",
          head: ["Say", "Don't say"],
          rows: [
            ["\"Thank you for telling me.\"", "\"Are you sure?\""],
            ["\"It's not your fault.\"", "\"Why didn't you tell anyone before?\""],
            ["\"I need to tell someone who can help.\"", "\"I promise I won't tell.\""],
            ["\"Tell me what happened.\"", "\"Did your uncle do that?\""],
          ],
        },
        { type: "p", text: "Listen, stay calm and let the child use their own words. Don't investigate, and don't ask them to repeat it for someone else. That's for trained people." },
      ],
    },
    {
      id: "signs",
      heading: "What signs should you notice in a child who can't tell you?",
      blocks: [
        { type: "p", text: "Children who don't speak, or who need help with washing and dressing, may not be able to report harm. You may be the person who notices. Look for a change:" },
        {
          type: "list",
          items: [
            "New marks or injuries, or explanations that don't fit",
            "Fear of a person or a place that used to be fine",
            "Going back to old behaviours, such as wetting",
            "Hunger, tiredness or dirty clothes, again and again",
            "A sudden change in mood or behaviour",
          ],
        },
        { type: "p", text: "Any of these can have an innocent cause. Be careful not to explain it away as \"part of the autism\". Report what you saw, and let the people responsible work out why." },
      ],
    },
    {
      id: "hotlines",
      heading: "Which numbers should you save?",
      blocks: [
        {
          type: "table",
          caption: "Official reporting channels, checked December 2026",
          head: ["Who", "Contact"],
          rows: [
            ["Police emergency", "999"],
            ["Ministry of Interior, child protection", "116111"],
            ["Ministry of Education, Child Protection Unit", "80085"],
            ["Dubai: Community Development Authority", "800988"],
            ["Dubai Foundation for Women and Children", "800111"],
            ["Abu Dhabi: Family Care Authority", "800444"],
            ["Sharjah: child protection centre", "800700"],
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "What if I'm wrong?", a: "You're reporting a concern, not accusing anyone. Trained people decide what it means. Staying silent because you weren't certain is the bigger risk." },
    { q: "Do I have to report if the parents employ me?", a: "Yes, a worry about a child's safety comes before who pays you. In Abu Dhabi schools, the duty covers anyone who works with students, and any member of the public can call 116111." },
    { q: "Can I tell the parents first?", a: "Not if you suspect harm. Speaking to them first can put the child at more risk or get in the way of the people who need to look into it. Tell the child protection lead and let them decide." },
    { q: "Do LSAs need child protection training?", a: "ADEK requires all staff to complete the student protection training it mandates, and Individual Assistants to be trained in the school's procedures. Wherever you work, ask for it in your first week." },
  ],
  sources: ["uaeChildSafety", "adekProtection", "adekInclusion"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["aba-ethics-for-therapists", "toileting-and-personal-care", "positive-handling-in-schools", "first-week-as-an-lsa"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
