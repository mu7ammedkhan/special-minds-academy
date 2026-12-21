import type { Guide } from "./types";

// Interview practice for technician-level ABA and LSA roles. The questions and
// answers are ours; the ethics and role points follow IBAO's IBT Handbook, v5.

export const guide: Guide = {
  slug: "aba-therapist-interview-questions",
  category: "Careers and training",
  title: "ABA therapist and LSA interview questions, with sample answers",
  metaTitle: "ABA Therapist and LSA Interview Questions (UAE)",
  description:
    "15 questions UAE centres and schools ask ABA therapists, LSAs and shadow teachers, what the interviewer is checking, and answers you can make your own.",
  keywords: ["ABA therapist interview questions", "LSA interview questions Dubai", "shadow teacher interview questions", "learning support assistant interview questions", "behaviour therapist interview", "RBT interview questions", "ABA job UAE"],
  answer:
    "Expect three kinds of question: what you know (reinforcement, prompting, functions of behaviour), what you'd do (a child hits you, a parent asks for advice) and how you work (data, feedback, confidentiality). The strongest answers use a real example, say what you recorded, and make clear that you follow the plan and ask your supervisor when you're unsure.",
  keyFacts: [
    { label: "What they test", value: "Knowledge, judgement and reliability" },
    { label: "Often included", value: "A role play, a short observation or a trial session" },
    { label: "Best preparation", value: "Three real stories you can tell in under two minutes" },
    { label: "Biggest mistake", value: "Saying you'd change the plan yourself" },
    { label: "Ask them", value: "Who supervises me, and how often?" },
  ],
  sections: [
    {
      id: "knowledge",
      heading: "Which knowledge questions come up?",
      blocks: [
        { type: "p", text: "Usually the basics, asked simply. Give a one-line definition, then an example from your own work." },
        {
          type: "table",
          caption: "Common knowledge questions and a short answer to each",
          head: ["Question", "A short, strong answer"],
          rows: [
            ["What is reinforcement?", "Anything that follows a behaviour and makes it more likely next time. For one boy I worked with, it was 30 seconds with a spinning top."],
            ["What are the four functions of behaviour?", "Attention, escape, getting something, and automatic, which means it feels good or brings relief by itself."],
            ["What's the difference between a prompt and a reinforcer?", "A prompt comes before the response, to help it happen. A reinforcer comes after, to help it happen again."],
            ["What is ABC data?", "What happened just before, what the child did and what happened just after, written as facts."],
            ["How do you stop a child depending on prompts?", "Plan the fading from the start, give the least help that works, and reinforce independent answers more."],
          ],
        },
        { type: "p", text: "To revise, read [functions of behaviour](/guides/functions-of-behaviour), [reinforcement](/guides/reinforcement-in-aba) and [prompting](/guides/prompting-and-prompt-fading)." },
      ],
    },
    {
      id: "scenarios",
      heading: "How should you answer \"what would you do if…\" questions?",
      blocks: [
        { type: "p", text: "Keep to one order: safety, the plan, the record, the supervisor. Interviewers want to see that you stay calm and don't improvise." },
        {
          type: "list",
          items: [
            "\"A child starts hitting himself.\" I'd keep him safe, using what his plan says and the training I've had, and reduce the demands and noise around him. Then I'd record what came before and after, and tell my supervisor the same day.",
            "\"The plan isn't working.\" I'd check that I'm following it correctly, keep collecting data and show my supervisor. I wouldn't change it myself.",
            "\"A parent asks you what you think is wrong with their child.\" I'd say what we worked on today, and that questions about a diagnosis or the plan are for my supervisor, who I'd let know.",
            "\"The class teacher ignores the behaviour plan.\" I'd ask when we could talk, find out what's hard about it in a class of 25, and bring that to the inclusion team.",
            "\"You see a bruise and the child says something worrying.\" I'd listen, not question them, write down their exact words, and report it straight away under the safeguarding policy.",
          ],
        },
      ],
    },
    {
      id: "about-you",
      heading: "What will they ask about you?",
      blocks: [
        { type: "p", text: "They want to know whether you'll still be here, and still kind, in March." },
        {
          type: "table",
          caption: "Personal questions and what they're really asking",
          head: ["Question", "What they want to know", "A good way in"],
          rows: [
            ["Why this work?", "Do you know what it's like?", "A moment with one child, not \"I love children\""],
            ["Tell me about a hard day.", "Do you reflect, or blame?", "What went wrong, what you changed, what happened next"],
            ["How do you take feedback?", "Will supervision work?", "Something a supervisor corrected, and how you do it now"],
            ["Where do you want to be in three years?", "Will you grow with us?", "A credential you're working towards, such as the IBT"],
            ["How do you handle confidentiality?", "Can we trust you with families?", "You don't discuss children outside work, or post about them, even without names"],
          ],
        },
      ],
    },
    {
      id: "practical",
      heading: "What happens in a trial session or role play?",
      blocks: [
        { type: "p", text: "You may be asked to spend time with a child, run a short teaching task or watch a clip and take data. They're looking at how you are with the child, more than at perfect technique." },
        {
          type: "steps",
          items: [
            { title: "Ask before you start", body: "What does the child like? What's hard for them? Is there anything I shouldn't do?" },
            { title: "Play first", body: "Spend a few minutes joining in with what they enjoy, without asking for anything." },
            { title: "Keep instructions short", body: "Say it once, wait, then help. Repeating an instruction five times is the most common slip." },
            { title: "Write something down", body: "Two or three factual lines about what you saw will set you apart." },
          ],
        },
      ],
    },
    {
      id: "ask-them",
      heading: "What should you ask the employer?",
      blocks: [
        { type: "p", text: "Good questions show you take the job seriously, and they protect you. In ABA, supervision matters most: IBAO requires IBTs to be supervised at least an hour every month, and recommends far more for new ones." },
        {
          type: "list",
          items: [
            "Who will supervise me, what's their credential, and how often will they see me work?",
            "Will my hours count towards a credential, and will someone sign for them?",
            "Which licence does this role need, and who applies and pays for it?",
            "How many children will I work with, and what are the hours, including notes and travel?",
            "What are the salary, visa, insurance and holiday arrangements?",
          ],
        },
        { type: "p", text: "For the licence question, read [our guide to licensing in the UAE](/guides/aba-therapist-licence-uae) before you go." },
      ],
    },
  ],
  faqs: [
    { q: "How do I answer with no ABA experience?", a: "Say so, then show what carries over: patience with one child, keeping notes, following instructions. Mention any training you've started. Employers hire beginners who are honest and willing to be supervised." },
    { q: "What should I bring to an LSA interview?", a: "Certificates, your passport and visa copies, referee details, police clearance if you have it, and one example of notes or materials you've made, with every child's details removed." },
    { q: "Will they ask about autism?", a: "Very likely. Have a plain description ready, say that every autistic person is different, and give an example of adapting to one child's needs." },
    { q: "What are red flags in an ABA employer?", a: "No named supervisor, vague answers about licensing, being asked to write or change plans yourself, or being told data doesn't matter." },
    { q: "Is it fine to say I don't know?", a: "Yes, if you add what you'd do next: \"I haven't come across that. I'd check the plan and ask my supervisor before trying anything.\"" },
  ],
  sources: ["ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["shadow-teacher-qualifications-uae", "aba-therapist-licence-uae", "functions-of-behaviour", "aba-career-path-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
