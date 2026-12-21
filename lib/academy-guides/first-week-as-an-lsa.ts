import type { Guide } from "./types";

// First week with a new child. ADEK Inclusion Policy v1.3 (DLP, PEEP) and
// Student Protection Policy v1.1 (Child Protection Coordinator, training).

export const guide: Guide = {
  slug: "first-week-as-an-lsa",
  category: "Supporting children in class",
  title: "Your first week as an LSA: what to ask, read and do each day",
  metaTitle: "Your First Week as an LSA: What to Ask and Do",
  description:
    "Starting as a learning support assistant or shadow teacher? A day-by-day plan for your first week: what to read, who to meet, and how to win the child's trust.",
  keywords: ["first week as LSA", "first day as learning support assistant", "new shadow teacher tips", "LSA induction", "starting as a teaching assistant SEN"],
  answer:
    "Spend your first week learning, not fixing. Read the child's learning plan, find out about medical needs and who to tell about a safeguarding worry, and watch how the child manages the day. Build trust by being pleasant and predictable. Agree with the teacher when you should step in. Bring in new strategies only once you understand what already works.",
  keyFacts: [
    { label: "Before day one", value: "Read the plan, medical information and emergency instructions" },
    { label: "Days 1 to 3", value: "Watch, get to know the child and keep demands low" },
    { label: "Days 4 and 5", value: "Agree one target and your signals with the teacher" },
    { label: "Don't", value: "Change what's working because you'd do it differently" },
  ],
  sections: [
    {
      id: "ask-first",
      heading: "What should you ask before you start?",
      blocks: [
        {
          type: "list",
          items: [
            "Which learning plan is current, and which targets are mine to work on?",
            "Are there allergies, medicines, seizures or anything else that could be an emergency?",
            "Does the child leave the room or the building when upset? What's agreed if that happens?",
            "How do they say yes, no, stop and toilet?",
            "What do they love? What upsets them?",
            "Who do I tell if I'm worried about the child's safety?",
            "Who speaks to the parents, and how?",
          ],
        },
        { type: "p", text: "In Abu Dhabi, schools appoint a Child Protection Coordinator, and students who need help to get out in an emergency have a personal evacuation plan. Ask for both on the first morning, wherever you work. [Child protection for LSAs](/guides/child-protection-for-lsas-uae) covers what to do with a concern." },
      ],
    },
    {
      id: "day-by-day",
      heading: "What should you do each day?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Day 1: be good company", body: "Learn names, sit near and join in with something the child enjoys. Ask for almost nothing. Follow the teacher's lead." },
            { title: "Day 2: watch the whole day", body: "Note when things go well and when they get hard. Look at the time, the room, the noise and who's there." },
            { title: "Day 3: test how much help is needed", body: "Wait ten seconds before you help. You'll often find the child can already do it." },
            { title: "Day 4: agree signals with the teacher", body: "Decide how you'll say \"we need a break\" and how they'll say \"step back\" without stopping the lesson." },
            { title: "Day 5: choose one target", body: "Pick one from the plan with the teacher. Write down what the child does now, so you can see progress later." },
          ],
        },
      ],
    },
    {
      id: "trust",
      heading: "How do you get the child to trust you?",
      blocks: [
        { type: "p", text: "Turn up as the same person every day. Say what will happen, then do it. If the first thing a child learns about you is that you bring work and take away toys, the second week will be harder than the first. [Pairing and rapport](/guides/pairing-and-rapport) explains how to do this step by step." },
        { type: "p", text: "Expect some testing. A child who has had several adults come and go may want to know whether you'll stay." },
      ],
    },
    {
      id: "mistakes",
      heading: "What do new LSAs get wrong?",
      blocks: [
        {
          type: "table",
          caption: "Common first-week mistakes",
          head: ["Mistake", "Do this instead"],
          rows: [
            ["Sitting shoulder to shoulder all day", "Sit where you can see, and move in when needed"],
            ["Talking all the time", "Say it once, then point or wait"],
            ["Bringing five new strategies", "Ask what's already working"],
            ["Comparing with your last child", "Start from this child's plan"],
            ["Saving questions for Friday", "Ask the same day"],
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "What if there's no plan for the child?", a: "Ask the head of inclusion who's writing it and when. Until then, agree two or three simple targets with the teacher in writing, so you aren't guessing." },
    { q: "What if the child doesn't like me?", a: "Give it time. Keep demands low, be around when good things happen, and let the child come to you. If it hasn't improved after two or three weeks, ask for someone to watch and advise." },
    { q: "Should I meet the parents in the first week?", a: "It helps, if the school agrees. A short meeting with the teacher present lets you hear what works at home, and it sets out who the parents should contact." },
    { q: "What should I bring on my first day?", a: "A small notebook, comfortable shoes, water and your documents. Leave your personal phone in your bag, and ask about the school's phone rules." },
  ],
  sources: ["adekInclusion", "adekProtection"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["lsa-daily-routine", "pairing-and-rapport", "how-to-read-an-iep", "child-protection-for-lsas-uae"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
