import type { Guide } from "./types";

// Skills assessments: figures from Project ACCESS's fact sheet (Missouri State
// University); IBAO's IBT content 4.3 lists all three.

export const guide: Guide = {
  slug: "vb-mapp-ablls-afls",
  category: "Behaviour, data and practice",
  title: "VB-MAPP, ABLLS-R and AFLS: the skills assessments you'll meet in ABA",
  metaTitle: "VB-MAPP vs ABLLS-R vs AFLS: ABA Skills Assessments",
  description:
    "What the VB-MAPP, ABLLS-R and AFLS measure, the ages they suit, how the scores become goals, and how an ABA therapist or LSA helps to carry them out.",
  keywords: ["VB-MAPP", "ABLLS-R", "AFLS assessment", "VB-MAPP vs ABLLS", "ABA skills assessment", "VB-MAPP milestones", "verbal behaviour assessment"],
  answer:
    "They're three checklists ABA teams use to see what a learner can do and what to teach next. The VB-MAPP looks at early language and social skills up to a developmental age of about 4. The ABLLS-R covers a wider range of learning skills. The AFLS looks at everyday independence, from early primary age to adulthood. None of them diagnoses autism or gives an IQ score.",
  keyFacts: [
    { label: "VB-MAPP", value: "170 milestones and 24 learning barriers; birth to 4 years, developmentally" },
    { label: "ABLLS-R", value: "544 skills in 25 areas; about 2 to 6 years and over, developmentally" },
    { label: "AFLS", value: "6 modules on daily living; early primary to adulthood" },
    { label: "Used for", value: "Choosing goals and tracking progress" },
    { label: "Your role", value: "Help to gather information. An analyst interprets it" },
  ],
  sections: [
    {
      id: "compare",
      heading: "How do the VB-MAPP, ABLLS-R and AFLS compare?",
      blocks: [
        {
          type: "table",
          caption: "Three assessments side by side",
          head: ["", "VB-MAPP", "ABLLS-R", "AFLS"],
          rows: [
            ["Full name", "Verbal Behavior Milestones Assessment and Placement Program", "Assessment of Basic Language and Learning Skills, Revised", "Assessment of Functional Living Skills"],
            ["Looks at", "Early language, play and social skills, and what gets in the way", "Language, academic, self-help and movement skills", "Living at home, at school, at work and in the community"],
            ["Size", "170 milestones, 24 barriers", "544 skills in 25 areas", "6 modules"],
            ["Suits", "Early learners", "Detailed teaching goals", "Older children, teenagers and adults"],
          ],
        },
        { type: "p", text: "The ages are developmental. A 9-year-old who is just beginning to use words may still learn most from a VB-MAPP." },
      ],
    },
    {
      id: "how-its-done",
      heading: "How is one carried out?",
      blocks: [
        { type: "p", text: "Through a mix of watching, trying things and asking people who know the learner. Some skills show up in play. Others you test, such as \"Can you give me the cup?\" It's usually spread over several sessions, because a tired child looks less able than they are." },
        {
          type: "list",
          items: [
            "Pair first. Nobody shows their best to a stranger with a clipboard.",
            "Don't help. A hint you didn't notice turns \"not yet\" into \"yes\".",
            "Ask about home. He may put his shoes on every morning and refuse to at the centre.",
            "Record what you saw, including \"did it once, then not again\".",
          ],
        },
      ],
    },
    {
      id: "to-goals",
      heading: "How do scores become goals?",
      blocks: [
        { type: "p", text: "The analyst looks at the pattern, not the total. A learner who names 50 things but asks for none needs to work on asking, not on naming 60. Goals should also matter in the learner's life and to the family, so a gap on the grid isn't always worth teaching." },
        { type: "p", text: "The VB-MAPP also looks at barriers, such as depending on prompts. That can explain why teaching has stalled better than any skill score. If you're not sure what the language headings mean, start with [the verbal operants](/guides/verbal-operants)." },
      ],
    },
    {
      id: "parents",
      heading: "How do you talk to parents about the results?",
      blocks: [
        { type: "p", text: "Leave the interpretation to your supervisor. A coloured grid with many empty boxes can be hard for a parent to see. If you're asked, say what you've enjoyed seeing the child do, and offer to arrange a call with the analyst. Never compare one child's grid with another's." },
      ],
    },
  ],
  faqs: [
    { q: "Is the VB-MAPP a diagnostic test?", a: "No. It shows current language and learning skills to help plan teaching. Diagnosis is done by qualified professionals using other tools." },
    { q: "Which is better, VB-MAPP or ABLLS-R?", a: "Neither in general. The VB-MAPP is often chosen for early language, and the ABLLS-R for a broader, more detailed list of skills. The analyst chooses." },
    { q: "Can an IBT or RBT administer the VB-MAPP?", a: "They often help with parts of it under supervision. An analyst should be responsible for the scoring, the interpretation and the goals." },
    { q: "How often is it repeated?", a: "It varies between services, and your supervisor will set it. The point is to compare the learner with their own last result." },
  ],
  sources: ["assessmentSheet", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "iba-training"],
  relatedGuides: ["verbal-operants", "pairing-and-rapport", "aba-graphs", "ibt-training-syllabus"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
