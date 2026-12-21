import type { Guide } from "./types";

// LSAs and parents. ADEK Digital Policy v1.1 (photos need written parental
// consent, p.12; staff social media, p.13) and Student Protection Policy v1.1
// (confidentiality).

export const guide: Guide = {
  slug: "talking-to-parents-as-an-lsa",
  category: "Supporting children in class",
  title: "Talking to parents as an LSA: what to say, what to leave to the teacher",
  metaTitle: "How LSAs Should Talk to Parents: What to Say",
  description:
    "How to talk to parents as an LSA or shadow teacher: home time handovers, WhatsApp, bad days, photos and what to pass on to the teacher, with example wording.",
  keywords: ["LSA communication with parents", "shadow teacher parents communication", "home school communication book", "what to say to parents SEN", "teaching assistant parents WhatsApp"],
  answer:
    "Agree with the school what you can share, then keep it short, kind and factual. Tell parents what happened, not what you think it means. Leave progress, diagnosis, placement and complaints to the teacher or head of inclusion. Don't discuss other children, don't send photos without permission, and use the school's channel instead of your personal phone.",
  keyFacts: [
    { label: "Yours to share", value: "What the child did today, as agreed with the teacher" },
    { label: "Not yours", value: "Diagnosis, progress judgements, other children, school decisions" },
    { label: "Photos in Abu Dhabi", value: "Schools need parents' written consent first" },
    { label: "WhatsApp in Abu Dhabi", value: "School staff can't message parents from personal accounts" },
    { label: "Best order", value: "Something that went well, one fact, then what's next" },
  ],
  sections: [
    {
      id: "share",
      heading: "What can an LSA tell parents?",
      blocks: [
        {
          type: "table",
          caption: "Who should say it",
          head: ["The parent asks", "You can say", "Pass on"],
          rows: [
            ["\"How was his day?\"", "\"He played football at break and finished his maths. After lunch was harder.\"", "Tell the teacher you've spoken"],
            ["\"Is he behind the others?\"", "\"His teacher is the best person for that. Shall I ask her to call you?\"", "Yes, same day"],
            ["\"Do you think it's autism?\"", "\"I can't answer that, but I can tell the school you'd like to talk.\"", "Yes, to the head of inclusion"],
            ["\"Who hit him?\"", "\"I can't talk about other children. The teacher will call you today.\"", "Yes, straight away"],
          ],
        },
      ],
    },
    {
      id: "bad-day",
      heading: "How do you tell a parent about a bad day?",
      blocks: [
        { type: "p", text: "Not at the gate, in front of other families and with the child listening. If it was serious, the teacher should call. If you've been asked to write it, use facts:" },
        {
          type: "table",
          caption: "The same event, written two ways",
          head: ["Avoid", "Better"],
          rows: [
            ["\"Terrible afternoon. Very aggressive.\"", "\"At 1:10 the fire bell went off. He pushed a chair and cried for about ten minutes. He then sat in the book corner and joined art at 1:35.\""],
          ],
        },
        { type: "p", text: "The second version tells a parent what started it and that it ended well. The first one just ruins their evening." },
      ],
    },
    {
      id: "whatsapp",
      heading: "Should you message parents on WhatsApp?",
      blocks: [
        { type: "p", text: "In Abu Dhabi schools, no. ADEK's Digital Policy says staff must not use personal accounts, including WhatsApp, to communicate with students or their parents. Everywhere else, use the channel the school gives you. A personal chat starts with good news and ends with questions at eleven at night, and there's no record the school can see. If a family employs you directly, ask the school how daily updates should reach them, and agree a time and a format." },
        { type: "p", text: "Photos need extra care. In Abu Dhabi, ADEK's Digital Policy lets schools photograph or film students only with parents' written consent. Even with consent, use a school device and make sure no other child is in the picture." },
      ],
    },
    {
      id: "home-tells-you",
      heading: "What should you ask parents?",
      blocks: [
        { type: "p", text: "They know things you can't see. Three questions are usually enough: Did he sleep? Has anything changed at home? What helped last time? A grandparent's visit or a new medicine can explain a whole week." },
        { type: "p", text: "If something a parent or child tells you makes you worried about the child's safety, don't sort it out in the conversation. Follow [the child protection steps](/guides/child-protection-for-lsas-uae)." },
      ],
    },
  ],
  faqs: [
    { q: "What if the parents employ me directly?", a: "You still work inside the school's rules. Ask for a short meeting with the parents and the head of inclusion to agree what you report, to whom and how often." },
    { q: "Can I accept gifts from parents?", a: "Check the school's policy first. Many schools allow small gifts and ask staff to declare or refuse larger ones or cash." },
    { q: "What if a parent criticises the teacher to me?", a: "Listen, don't agree or defend, and suggest they speak to the teacher or head of inclusion. Repeating it in the staffroom helps nobody." },
    { q: "Should I write in a communication book every day?", a: "If the school uses one, yes, and keep it to two or three lines. Write as if the child will read it one day." },
  ],
  sources: ["adekDigital", "adekProtection"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["working-with-the-class-teacher", "aba-session-notes", "aba-ethics-for-therapists", "child-protection-for-lsas-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
