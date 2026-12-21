import type { Guide } from "./types";

// The IBT exam and what has to be done before it. Exam facts are from IBAO's
// IBT Handbook, version 5, sections 8 to 10 and 12.

export const guide: Guide = {
  slug: "ibt-exam",
  category: "IBT",
  title: "The IBT exam: format, questions, and how to prepare",
  metaTitle: "IBT Exam: Format, Questions and How to Prepare",
  description:
    "The IBT exam has 75 questions in 2 hours, taken online with a virtual proctor. What to finish before you can sit it, what it covers, and a revision plan.",
  keywords: ["IBT exam", "IBAO IBT exam questions", "IBT exam format", "how to pass the IBT exam", "IBT practice questions", "Candidate Skills Testing IBT", "IBT exam preparation"],
  answer:
    "The IBT exam is IBAO's online test for the International Behavior Therapist credential. It has 75 multiple-choice or true/false questions and a 2-hour limit, and it's proctored online, so there's no test centre. You can sit it once your training, supervised practice, skills tests and continuing education are done. IBAO's handbook doesn't publish a pass mark.",
  keyFacts: [
    { label: "Questions", value: "75, multiple choice or true/false" },
    { label: "Time", value: "2 hours, about 96 seconds a question" },
    { label: "Where", value: "Online, with virtual proctoring. No test centre" },
    { label: "Fee", value: "Included in IBAO's US$120 registration" },
    { label: "Before you can sit it", value: "40 hours of training, 300 practice hours, 10 hours of supervision, 2 skills tests and 4 hours of continuing education" },
    { label: "Pass mark", value: "Not published in IBAO's handbook. Ask IBAO" },
  ],
  sections: [
    {
      id: "format",
      heading: "What is the IBT exam like?",
      blocks: [
        { type: "p", text: "It's 75 questions in 2 hours, each one either multiple choice or true/false. You take it at home, on your own computer, with the proctoring done online. IBAO asks for a quiet, bare work space and an internet connection." },
        { type: "p", text: "Two hours for 75 questions gives you about 96 seconds each (120 minutes ÷ 75). That's enough to read a short scenario twice, but not enough to work out a definition you never learned." },
        { type: "p", text: "IBAO describes the content as ABA basics, disabilities, teaching variations, evidence-based strategies and more. The topics come from the same list as your 40-hour training, so [the training syllabus](/guides/ibt-training-syllabus) is also your revision list." },
      ],
    },
    {
      id: "before-the-exam",
      heading: "What do you have to finish before the IBT exam?",
      blocks: [
        { type: "p", text: "Everything else. IBAO opens the exam when all the other requirements have been met, so the exam comes last." },
        {
          type: "table",
          caption: "What IBAO's handbook asks for before the exam",
          head: ["Requirement", "Detail"],
          rows: [
            ["Education", "High school diploma or regional equivalent"],
            ["Training", "40 hours on IBAO's required content"],
            ["Supervised practice", "300 hours"],
            ["Supervision", "10 hours: 1 for every 30 hours of practice"],
            ["Candidate Skills Testing", "2 tests, on different skill sets"],
            ["Continuing education", "4 hours: 1 ethics, 1 cultural diversity and awareness, 2 other ABA topics"],
          ],
        },
        { type: "p", text: "The continuing education is easy to miss, because many people assume it only starts after they qualify. The practice hours take longest, and [the guide to the 300 hours](/guides/ibt-supervised-practice-hours) explains how to log them so they count." },
      ],
    },
    {
      id: "skills-tests",
      heading: "What is Candidate Skills Testing?",
      blocks: [
        { type: "p", text: "It's a practical check, separate from the exam. Your supervisor watches you carry out a skill with a learner and scores it. You need two, on two different skills." },
        {
          type: "list",
          items: [
            "Each test lasts at least 10 minutes and covers at least 10 steps of the skill.",
            "You need at least 80% accuracy.",
            "Your supervisor picks the skills from the work they're supervising, such as discrete trials, data collection or a reinforcement programme.",
            "It can be done in person, on a video call or from a recording.",
            "You can repeat it. IBAO sets no limit on attempts.",
          ],
        },
        { type: "p", text: "In IBAO's own example, a discrete trial is broken into 10 steps, such as organising materials, gaining the learner's attention, giving the instruction and recording data. Ask your supervisor for their checklist early, and practise against it." },
      ],
    },
    {
      id: "how-to-prepare",
      heading: "How should you prepare for the IBT exam?",
      blocks: [
        { type: "p", text: "Revise from IBAO's topic list, not from RBT practice papers. The two exams share a lot of ABA, but RBT questions follow a different board's outline and rules." },
        {
          type: "steps",
          items: [
            { title: "Turn the topic list into a checklist", body: "IBAO's [IBT Handbook](https://theibao.com/documents/ibt-handbook?language=English) lists every topic in section 13. For each one, write a one-line definition and an example from your own practice without looking it up." },
            { title: "Mark the gaps", body: "Any line you can't fill in is where to spend your time. Go back to that part of your training." },
            { title: "Learn the pairs people mix up", body: "Negative reinforcement and punishment, DRA and DRI, partial and whole interval recording, frequency and duration, mand and tact. Write one example of each that couldn't be the other." },
            { title: "Practise with scenarios", body: "Take a real moment from a session. Name the antecedent, the behaviour, the consequence and the likely function, then say what you'd do and why." },
            { title: "Do one timed run", body: "Answer 75 questions in 2 hours, in the room you'll use. Check your camera, microphone and connection at the same time." },
          ],
        },
        { type: "p", text: "Start with [functions of behaviour](/guides/functions-of-behaviour), [reinforcement](/guides/reinforcement-in-aba) and [data collection](/guides/aba-data-collection-methods). Each is a full topic on IBAO's list, and they come up in almost everything else." },
      ],
    },
    {
      id: "practice-questions",
      heading: "What might an IBT exam question look like?",
      blocks: [
        { type: "p", text: "These are ours, written for practice. They aren't IBAO questions." },
        {
          type: "list",
          ordered: true,
          items: [
            "A child throws his worksheet and is sent out of class. The throwing increases over the next week. What is the most likely function? Escape: throwing gets him away from the work, so sending him out rewards it.",
            "You want to know how long a learner stays at the table. Which measure fits? Duration, because the question is how long, not how often.",
            "True or false: negative reinforcement reduces a behaviour. False. All reinforcement increases behaviour. \"Negative\" means something is taken away.",
            "A learner asks for a drink because she's thirsty. Is that a mand or a tact? A mand: it's a request, driven by wanting the drink.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "What is the pass mark for the IBT exam?", a: "IBAO's IBT Handbook (version 5) doesn't state one. If a course or website quotes a figure, ask where it comes from, and check with IBAO at info@theibao.com." },
    { q: "Can I take the IBT exam from the UAE?", a: "Yes. It's online with virtual proctoring, and IBAO says no test centre or travel is needed. You need a quiet room, a computer and a steady internet connection." },
    { q: "Is the IBT exam the same as the RBT exam?", a: "No. The IBT is IBAO's credential and the RBT is the BACB's, with different exams and rules. New RBT applicants must live in a country the BACB authorises, and the UAE isn't one of them. The IBT is open to people living here." },
    { q: "Is the exam fee separate from registration?", a: "No. IBAO's US$120 registration includes the exam. You pay for your training and supervision separately." },
    { q: "Can I sit the exam before finishing my 300 hours?", a: "No. IBAO opens the exam once all the requirements are met, including 300 hours of supervised practice, 10 hours of supervision and both skills tests." },
  ],
  sources: ["ibaoIbtHandbook", "ibaoIbt", "bacbInternational"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["ibt-supervised-practice-hours", "ibt-training-syllabus", "ibt-requirements", "functions-of-behaviour"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
