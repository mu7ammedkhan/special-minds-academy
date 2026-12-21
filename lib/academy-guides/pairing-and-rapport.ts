import type { Guide } from "./types";

// Pairing: IBAO's IBT content 2.7 (pairing, conditioned reinforcers); dignity
// and preferences from IBAO's Ethical Guidelines, 1.1.

export const guide: Guide = {
  slug: "pairing-and-rapport",
  category: "Teaching skills",
  title: "Pairing in ABA: how to build trust before you teach",
  metaTitle: "Pairing in ABA: Building Rapport With a New Learner",
  description:
    "What pairing means in ABA, what to do in your first sessions with a new child, the signs it's working, and how to bring in learning without losing trust.",
  keywords: ["pairing in ABA", "building rapport ABA", "first ABA session what to do", "pairing with a new client", "ABA rapport building", "conditioned reinforcer pairing"],
  answer:
    "Pairing means linking yourself with things the child enjoys, so that you become someone worth being near. In the first sessions you join their play, bring good things and ask for very little. You'll know it's working when they come to you, look for you or hand you a toy. Then you add small, easy requests, a few at a time.",
  keyFacts: [
    { label: "Goal", value: "The child chooses to be with you" },
    { label: "First sessions", value: "Lots of fun, almost no demands" },
    { label: "Good sign", value: "They come towards you, not away" },
    { label: "Not just the start", value: "Pair again after a break, a hard day or a change of staff" },
    { label: "Talk less", value: "Comment on play; don't quiz" },
  ],
  sections: [
    {
      id: "why",
      heading: "Why does pairing come first?",
      blocks: [
        { type: "p", text: "Because nobody learns well from a stranger who only turns up with demands. If your arrival means toys go away and questions start, the child learns to dread the doorbell. If it means bubbles, music and someone who gets their jokes, you're halfway to teaching already." },
      ],
    },
    {
      id: "first-session",
      heading: "What do you do in the first session?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Ask the family first", body: "What does she love? What frightens her? How does she say no? What should I never do?" },
            { title: "Arrive with something good", body: "Balloons, a spinning top, putty. Keep it with you, so the fun comes from you." },
            { title: "Sit near, not in front", body: "Stay at her level, a little to the side. Let her set the distance." },
            { title: "Copy and comment", body: "She rolls a car, you roll a car. \"Fast car!\" No questions, no \"What colour is it?\"" },
            { title: "Give freely", body: "Hand things over without asking for anything back. You're building an account you'll draw on later." },
            { title: "Leave on a high", body: "End while it's still fun." },
          ],
        },
      ],
    },
    {
      id: "signs",
      heading: "How do you know pairing is working?",
      blocks: [
        {
          type: "table",
          caption: "What to look for",
          head: ["Working", "Not yet"],
          rows: [
            ["Comes over when you arrive", "Leaves the room when you arrive"],
            ["Brings you things, or takes your hand", "Takes the toy and turns away"],
            ["Stays when you join in", "Moves off when you sit down"],
            ["Protests when you pack up", "Relaxes when you pack up"],
          ],
        },
        { type: "p", text: "It may take one session or several weeks. If the right-hand column still fits after a few visits, tell your supervisor and look at what you're bringing, how close you sit and how much you talk." },
      ],
    },
    {
      id: "adding-demands",
      heading: "How do you start teaching without losing trust?",
      blocks: [
        { type: "p", text: "Slip in one tiny request among many good things: \"High five!\" or \"Your turn.\" Make it something she can already do, reward it warmly, then go back to playing. If she's still with you, add another a few minutes later." },
        { type: "p", text: "Respect a no. IBAO's ethical guidelines ask you to include the client's preferences whenever you can. A child who learns that you listen to a small no has less need for a big one." },
        { type: "p", text: "After holidays, illness or a rough session, spend ten minutes pairing before you pick up the programme." },
      ],
    },
  ],
  faqs: [
    { q: "How long does pairing take in ABA?", a: "There's no fixed time. Go by the signs: the child approaches you, stays with you and accepts small requests. Pairing carries on in every session after that." },
    { q: "Is pairing just playing?", a: "It looks like it, but you're watching all the time: what she likes, how she communicates, what's too loud. Your notes from pairing often shape the first goals." },
    { q: "What if the child ignores me?", a: "Do something interesting nearby and don't look at them. Pour sand, spin a top, sing. Curiosity does more than calling their name ten times." },
    { q: "Does pairing apply to older learners?", a: "Yes. For a teenager it might be sharing music, asking about a game and being on time. Respect is the version of bubbles that works at 15." },
  ],
  sources: ["ibaoIbtHandbook", "ibaoEthics"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["preference-assessments", "natural-environment-teaching", "reinforcement-in-aba", "aba-therapist-interview-questions"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
