import type { Guide } from "./types";

// FCT: NCAEP 2020, pp.28 (31 studies) and 89.

export const guide: Guide = {
  slug: "functional-communication-training",
  category: "Behaviour, data and practice",
  title: "Functional communication training (FCT): replacing behaviour with words",
  metaTitle: "Functional Communication Training (FCT) in ABA",
  description:
    "How FCT teaches a child to ask for a break, help or attention instead of hitting or shouting: picking the message, teaching it, and what to do about waiting.",
  keywords: ["functional communication training", "FCT ABA", "teaching a child to ask for a break", "replacement behaviour", "FCT examples", "break card autism", "communication instead of behaviour"],
  answer:
    "Functional communication training (FCT) teaches someone to ask for what their behaviour has been getting them. If a child throws books to escape work, you teach him to hand over a break card, and he gets a break. The new message has to serve the same purpose, be easier than the behaviour and work every time at first. It starts with finding the function.",
  keyFacts: [
    { label: "Before you start", value: "A functional behaviour assessment" },
    { label: "The message", value: "A word, sign, picture or device button" },
    { label: "Rule one", value: "Same result as the old behaviour" },
    { label: "Rule two", value: "Easier and faster than the old behaviour" },
    { label: "Evidence", value: "An evidence-based practice in the 2020 NCAEP review, from 31 studies" },
  ],
  sections: [
    {
      id: "choose-message",
      heading: "How do you choose the right message?",
      blocks: [
        { type: "p", text: "Match it to what the behaviour gets. Teaching \"please\" to a child who hits to escape work won't help, because \"please\" doesn't end the work." },
        {
          type: "table",
          caption: "Behaviour, function and the message to teach",
          head: ["Behaviour", "What it gets", "Teach"],
          rows: [
            ["Throws the worksheet", "The work goes away", "\"Break\" card, or \"help me\""],
            ["Pinches while you talk to someone else", "You turn round", "A tap on the arm, or \"look\""],
            ["Screams when the tablet ends", "More tablet time", "\"One more minute?\""],
            ["Hits when children crowd him", "They move away", "\"Too close\", or a hand up"],
          ],
        },
        { type: "p", text: "Pick something he can do on his worst day. If he has five clear words when calm and none when upset, a card he can grab beats a sentence." },
      ],
    },
    {
      id: "teach",
      heading: "How do you teach it?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Practise while he's calm", body: "Set up an easy version of the situation. Give a short task, and prompt the card before any upset begins." },
            { title: "Answer at once", body: "He gives you the card. \"Break! Sure.\" The work goes away within a second or two." },
            { title: "Fade your help", body: "From guiding his hand, to pointing, to waiting." },
            { title: "Say yes every time, for now", body: "The card has to be more reliable than throwing. Ten breaks in an hour is fine this week." },
            { title: "Make the old way work less well", body: "Your supervisor's plan will say how to respond if he throws anyway, and how to keep everyone safe." },
          ],
        },
      ],
    },
    {
      id: "too-many",
      heading: "What if he asks for a break all day long?",
      blocks: [
        { type: "p", text: "That means it's working. Now teach waiting and doing, in small steps the plan sets out. \"Two more, then break.\" Then three more. A picture or timer helps him see that the break is coming." },
        { type: "p", text: "Don't suddenly start refusing. If the card stops working, he already knows something that used to." },
      ],
    },
    {
      id: "why-it-fails",
      heading: "Why does FCT sometimes fail?",
      blocks: [
        {
          type: "list",
          items: [
            "The function was wrong, so the message gets him something he didn't want.",
            "The card is in a drawer, or in the other classroom.",
            "Only one adult answers it.",
            "People say \"not now\" to the card and \"all right, all right\" to the screaming.",
            "It's taught only during a crisis, when nobody can learn.",
          ],
        },
        { type: "p", text: "Share the message with everyone he meets in a day, including the bus driver and Grandma." },
      ],
    },
  ],
  faqs: [
    { q: "What is an example of functional communication training?", a: "A child who runs out of class when it's noisy is taught to show a \"quiet place\" card. Each time he uses it, an adult takes him somewhere quiet." },
    { q: "Isn't giving a break rewarding bad behaviour?", a: "No, because the break follows the asking, not the behaviour. He's being rewarded for telling you." },
    { q: "Does FCT work for children who don't speak?", a: "Yes. The message can be a sign, a picture or a speech device. What matters is that other people understand it." },
    { q: "What is a replacement behaviour?", a: "A better behaviour that gets the same result as the difficult one. In FCT, the replacement is always a form of communication." },
  ],
  sources: ["ncaep", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["functions-of-behaviour", "verbal-operants", "extinction-and-extinction-bursts", "functional-behaviour-assessment"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
