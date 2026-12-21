import type { Guide } from "./types";

// The four functions, for trainees. Definitions follow IBAO's required content
// (IBT Handbook v5, 4.2 and 6.1) and the NCAEP 2020 report (pp.28-29);
// examples are ours. For parents, specialminds.ae covers behaviour at home.

export const guide: Guide = {
  slug: "functions-of-behaviour",
  category: "Behaviour, data and practice",
  title: "The four functions of behaviour, with examples from the classroom",
  metaTitle: "The Four Functions of Behaviour, With Examples",
  description:
    "Attention, escape, access and automatic: what the four functions of behaviour mean, how to spot each one with ABC data, and how to respond in class.",
  keywords: ["functions of behaviour", "four functions of behavior", "ABA functions of behavior", "ABC data", "escape maintained behaviour", "attention seeking behaviour ABA", "functional behaviour assessment"],
  answer:
    "Behaviour that keeps happening is getting the person something. ABA groups those reasons into four functions: attention from other people, escape from something unpleasant, access to an item or activity, and automatic, where the behaviour feels good or brings relief by itself. Two children can do the same thing for different reasons, so find the function before you choose a response.",
  keyFacts: [
    { label: "Attention", value: "Someone looks, talks, laughs or tells them off" },
    { label: "Escape", value: "A task, noise, place or person goes away" },
    { label: "Access", value: "They get an item or activity they want" },
    { label: "Automatic", value: "The behaviour itself feels good or brings relief, even when alone" },
    { label: "How you find out", value: "ABC data, interviews and observation, led by an analyst" },
  ],
  sections: [
    {
      id: "four-functions",
      heading: "What are the four functions of behaviour?",
      blocks: [
        { type: "p", text: "They're the four payoffs that keep a behaviour going. Take one behaviour, a pupil dropping to the floor, and look at what happens straight afterwards:" },
        {
          type: "table",
          caption: "One behaviour, four functions: a pupil drops to the floor",
          head: ["Function", "What happens before", "What happens after", "What keeps it going"],
          rows: [
            ["Attention", "The teacher is busy with another child", "Two adults rush over and talk to him", "People come to him"],
            ["Escape", "\"Time for writing\"", "The writing is put away until he's calm", "The task goes away"],
            ["Access", "The tablet is switched off", "He gets five more minutes to calm him down", "He gets the tablet back"],
            ["Automatic", "Nothing changes around him", "Nothing changes around him", "The floor feels good, or the pressure helps"],
          ],
        },
        { type: "p", text: "Some people learn these as SEAT: sensory, escape, attention, tangible. A behaviour can also have more than one function, or a different one at home and at school." },
      ],
    },
    {
      id: "why-it-matters",
      heading: "Why does the function matter?",
      blocks: [
        { type: "p", text: "Because the same response can fix one problem and feed another. Send a child out of class when he throws things for attention, and you may see less throwing. Send him out when he throws things to escape maths, and you've just taught him that throwing works." },
        { type: "p", text: "The point isn't to win. Each function tells you what the child needs and can't yet ask for in a better way. The usual aim is to teach that better way, and make it work faster than the old one." },
      ],
    },
    {
      id: "abc-data",
      heading: "How do you find the function with ABC data?",
      blocks: [
        { type: "p", text: "Write down the antecedent (just before), the behaviour and the consequence (just after), many times, then look for the pattern. One incident tells you almost nothing." },
        {
          type: "table",
          caption: "Vague notes and useful ABC notes",
          head: ["", "Vague", "Useful"],
          rows: [
            ["Antecedent", "He was in a bad mood", "10:05, asked to start the worksheet, noisy room"],
            ["Behaviour", "Had a tantrum", "Pushed the sheet off the desk and shouted for about 20 seconds"],
            ["Consequence", "I dealt with it", "I said \"take a break\" and he sat in the book corner for 5 minutes"],
          ],
        },
        {
          type: "steps",
          items: [
            { title: "Describe what you'd see on camera", body: "\"Kicked the chair twice\", not \"was aggressive\". Someone who wasn't there should be able to picture it." },
            { title: "Record the good moments too", body: "When does it not happen? A calm art lesson can tell you as much as a hard maths one." },
            { title: "Sort by the consequence", body: "After a week, count what followed. If the work stopped 12 times out of 15, escape is your best guess." },
            { title: "Take it to your supervisor", body: "ABC data shows what goes together, not what causes what. An analyst tests the idea before a plan is built on it." },
          ],
        },
      ],
    },
    {
      id: "matching-response",
      heading: "How do you match the response to the function?",
      blocks: [
        { type: "p", text: "Teach a better way to get the same thing, and change what comes before. These are typical ideas a supervising analyst might build into a plan:" },
        {
          type: "table",
          caption: "Typical plans for each function",
          head: ["Function", "Teach instead", "Change beforehand", "What tends to make it worse"],
          rows: [
            ["Attention", "Tapping an arm, saying \"look\"", "Give attention often, before they need to fight for it", "Long talks right after the behaviour"],
            ["Escape", "Asking for a break or for help", "Shorter tasks, choices, an easy task before a hard one", "Removing the work after the behaviour"],
            ["Access", "Asking, waiting, trading", "Warnings before something ends, a visual timer", "Handing it over to stop the noise"],
            ["Automatic", "A safe way to get the same feeling", "Movement breaks, things to touch or chew if advised", "Telling them off, which misses the reason"],
          ],
        },
        { type: "p", text: "Teaching a child to ask in place of the behaviour is called functional communication training. It's one of 28 evidence-based practices in the National Clearinghouse on Autism Evidence and Practice's 2020 review of research on autism." },
        { type: "note", title: "Know your role", text: "As an IBT, RBT, ABAT or LSA, you collect the data and carry out the plan. Deciding the function and writing the plan is the analyst's job. If a behaviour could hurt someone, or starts suddenly, tell your supervisor straight away. Pain and illness can cause it too." },
      ],
    },
  ],
  faqs: [
    { q: "What are the four functions of behaviour in ABA?", a: "Attention, escape, access to items or activities, and automatic, which is sometimes called sensory. They describe what a behaviour gets for the person." },
    { q: "Is \"attention seeking\" a bad thing?", a: "No. Wanting attention is normal. If a child uses difficult behaviour to get it, that usually means they don't have an easier way yet, so the plan teaches one." },
    { q: "Can one behaviour have two functions?", a: "Yes. Screaming might get a child out of a task and bring an adult over as well. The data may also show a different function in a different place." },
    { q: "What's the difference between ABC data and a functional behaviour assessment?", a: "ABC data is one tool. A functional behaviour assessment is the whole process of working out why a behaviour happens, using interviews, observation and data, led by a behaviour analyst." },
    { q: "Is all repetitive behaviour a problem to be stopped?", a: "No. Many repetitive movements are harmless and help a person feel calm. A plan is worth considering when a behaviour is unsafe or gets in the way of something the person wants or needs." },
  ],
  sources: ["ibaoIbtHandbook", "ncaep"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["functional-behaviour-assessment", "functional-communication-training", "antecedent-strategies", "reinforcement-in-aba"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
