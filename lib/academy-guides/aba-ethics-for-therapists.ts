import type { Guide } from "./types";

// Ethics for technicians: IBAO Ethical Guidelines, version 7 (clause numbers in
// the text) and IBT content section 7. Scenarios ours.

export const guide: Guide = {
  slug: "aba-ethics-for-therapists",
  category: "Behaviour, data and practice",
  title: "ABA ethics for therapists: what to do in 10 real situations",
  metaTitle: "ABA Ethics for Therapists: 10 Real Situations",
  description:
    "Gifts, WhatsApp, photos, babysitting, changing a plan: what IBAO's ethical guidelines ask of ABA therapists, and how to handle ten everyday situations.",
  keywords: ["ABA ethics", "IBAO ethical guidelines", "ABA therapist boundaries", "dual relationships ABA", "gifts from clients ABA", "confidentiality ABA", "ethics scenarios ABA"],
  answer:
    "ABA ethics come down to a few duties: do no harm, protect the client's dignity, privacy and consent, stay within your training, keep professional boundaries and speak up when something's wrong. The client is the person receiving the service, not whoever pays for it. When two duties pull against each other, pause, talk to your supervisor, weigh the options and record what you decided.",
  keyFacts: [
    { label: "The client is", value: "The person receiving the service, not whoever pays" },
    { label: "Consent", value: "Written, for assessment, plans, video and sharing information" },
    { label: "Records", value: "Kept safely for at least 7 years, or longer if local rules say so" },
    { label: "Competence", value: "Only do what you've been trained and supervised to do" },
    { label: "If in doubt", value: "Ask your supervisor before you act" },
  ],
  sections: [
    {
      id: "situations",
      heading: "What should you do in these ten situations?",
      blocks: [
        {
          type: "table",
          caption: "Everyday situations and a sound first response",
          head: ["Situation", "What to do"],
          rows: [
            ["A mother offers you a gold bracelet", "Thank her warmly and explain that you can't. Tell your supervisor. Ask about your employer's policy on small gifts and food, where refusing may offend"],
            ["Dad messages at 10pm for advice", "Answer in working hours, on the work channel: \"Good question. I'll ask our supervisor tomorrow\""],
            ["You're asked to babysit at the weekend", "Say no kindly. It blurs your role, and then your judgement"],
            ["You took a lovely photo of him painting", "Delete it, unless there's written consent and your employer allows it. Never post it"],
            ["A friend asks, \"Isn't he one of yours?\"", "\"I can't talk about who I work with\""],
            ["You think the plan is wrong", "Follow it if it's safe, collect data, and raise it the same day. Don't quietly change it"],
            ["You're asked to do something you've never been trained in", "Say so. Ask to be shown and supervised first"],
            ["A colleague handles a child roughly", "Make sure the child is safe, then report it under your safeguarding policy. This isn't gossip"],
            ["You missed half the data", "Leave it blank and say why. Never fill it in from imagination"],
            ["The family's customs differ from yours", "Ask, listen and adapt. Leave your shoes at the door, and your assumptions with them"],
          ],
        },
      ],
    },
    {
      id: "principles",
      heading: "What do IBAO's guidelines ask for?",
      blocks: [
        { type: "p", text: "IBAO's Ethical Guidelines (version 7) apply to every IBT and IBA. These parts matter most day to day:" },
        {
          type: "list",
          items: [
            "Dignity (1.1): treat clients with respect and include their preferences whenever possible.",
            "Do no harm, and use the most effective but least invasive option (1.2, 1.3).",
            "Consent (1.4) and confidentiality (1.5). Confidentiality can be broken only in limited cases, such as suspected abuse, imminent danger or a legal duty.",
            "Respect for culture, religion and background, and a duty to look at your own bias (2.1, 2.2).",
            "Working within your competence (3.4).",
            "Honest advertising and social media that protects privacy (5.1, 5.7).",
            "Professional boundaries, including no romantic relationships with clients or their caregivers (6.9 to 6.12).",
          ],
        },
        { type: "p", text: "Other boards have their own codes, so follow the one for your credential, along with your employer's policy and UAE law." },
      ],
    },
    {
      id: "problem-solving",
      heading: "How do you decide when two duties conflict?",
      blocks: [
        { type: "p", text: "IBAO sets out a problem-solving model instead of a rule for everything. In short:" },
        {
          type: "steps",
          items: [
            { title: "Notice the conflict", body: "Name the two duties: \"He's distressed\" against \"The plan is helping\"." },
            { title: "Talk to someone", body: "Your supervisor first, and the family where it's right." },
            { title: "List the options", body: "Include stopping for now." },
            { title: "Weigh them together and choose", body: "Ask what each one would mean for the client." },
            { title: "Do it", body: "And write down what was decided, by whom and why." },
            { title: "Look back", body: "Did it work? Share what you learned with the people you asked." },
          ],
        },
      ],
    },
    {
      id: "assent",
      heading: "What if the child says no?",
      blocks: [
        { type: "p", text: "Parents give consent. A child can still show whether they're willing, by coming to the table, staying or turning away. Treat that as information. If he leaves every time a certain activity comes out, the activity needs a rethink. Safety and health sometimes come first, but \"he has to learn to comply\" isn't a reason on its own." },
      ],
    },
  ],
  faqs: [
    { q: "Can ABA therapists accept gifts?", a: "Check your employer's policy. The risk is that a gift changes the relationship. Sharing a coffee or a sweet at a family's home is often fine, and refusing can be rude. Money, jewellery and expensive items are not." },
    { q: "Can I be friends with a client's family?", a: "Be warm, but keep it professional while you're working with them. IBAO asks you to tell everyone involved about any double relationship and to reconsider the work if it affects your judgement." },
    { q: "When can I break confidentiality?", a: "IBAO lists suspected abuse or neglect, a medical need, immediate danger and a legal obligation. Share only what's needed, and only with the right person." },
    { q: "Does IBAO have an ethics code for IBTs?", a: "Yes. Its Ethical Guidelines apply to IBTs and IBAs, and candidates sign an ethics agreement when they register." },
  ],
  sources: ["ibaoEthics", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["aba-session-notes", "behaviour-intervention-plan", "aba-therapist-interview-questions", "pairing-and-rapport"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
