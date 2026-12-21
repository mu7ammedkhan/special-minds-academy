import type { Guide } from "./types";

// Playtime. NCAEP 2020: peer-based instruction and intervention, social
// narratives and modelling among its 28 evidence-based practices. Bullying: u.ae
// children's safety page (report to MoE Child Protection Unit, 80085).

export const guide: Guide = {
  slug: "helping-a-child-at-playtime",
  category: "Supporting children in class",
  title: "Helping a child join in at playtime: what an LSA can do in the playground",
  metaTitle: "Helping a Child Join In at Playtime: LSA Guide",
  description:
    "Playtime can be the hardest part of the school day. How to help a child with additional needs join a game, make a friend and cope with noise, without hovering.",
  keywords: ["playground support SEN", "helping autistic child make friends", "social skills at playtime", "peer support autism school", "LSA playtime ideas", "structured play school"],
  answer:
    "Start a simple game the child already knows, bring in one or two kind classmates, then move away. Teach the words and rules beforehand, when it's quiet. Give the child a way to leave when it's too much. Your job is to make it easier for children to play together, not to be the child's playmate, so plan how you'll step back.",
  keyFacts: [
    { label: "Before", value: "Teach the game and the words in a quiet place" },
    { label: "During", value: "Start it, support it, step away" },
    { label: "How many children", value: "One or two at first" },
    { label: "Allow", value: "Some time alone, if the child wants it" },
  ],
  sections: [
    {
      id: "why-hard",
      heading: "Why is playtime so hard?",
      blocks: [
        { type: "p", text: "In class, someone tells you what to do. In the playground there are no instructions, it's loud, the rules change halfway through and nobody explains. A child who copes well in maths can be lost by 9:50." },
        { type: "p", text: "Watch for two or three days before you change anything. Where does the child go? Who do they watch? A child who stands near the football every day may want to play and not know how to start." },
      ],
    },
    {
      id: "join-in",
      heading: "How do you help a child join a game?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Pick a game with simple rules", body: "Chase, bowling, hopscotch, bubbles or a parachute. Everyone knows what winning looks like." },
            { title: "Teach it first", body: "Practise with you, then with one classmate, in a quiet corner." },
            { title: "Teach one way to join", body: "\"Can I play?\" works. So does a card, or standing on a \"join in\" spot." },
            { title: "Choose the first partners", body: "Ask one or two children who like the same thing. Tell them how: \"Say his name, then show him.\"" },
            { title: "Start it, then step back", body: "Play for two minutes, become the scorekeeper, then go and stand by the wall." },
          ],
        },
        { type: "p", text: "Supporting classmates to include a child is one of the 28 evidence-based practices in the 2020 US review of autism research. It works best when the other children get help too." },
      ],
    },
    {
      id: "hovering",
      heading: "How close should you stand?",
      blocks: [
        { type: "p", text: "As far away as is safe. Children rarely invite someone to play when there's an adult attached. If the plan says you must be close because of a safety risk, stay close and be busy: hold the skipping rope, or run the race." },
        { type: "p", text: "A quick test: if you left, would the game go on? When the answer is yes, you can move away." },
      ],
    },
    {
      id: "alone-or-left-out",
      heading: "Is the child alone, or left out?",
      blocks: [
        { type: "p", text: "Some children need a break from people, and walking the edge of the playground is how they get it. Let them. Others are alone because nobody has let them in. Their face, and what they look at, usually tells you which." },
        { type: "p", text: "If a child is being teased, copied or tricked into doing things for a laugh, that's bullying, even when they're laughing too. Tell the teacher the same day. In the UAE, families can also report bullying to the Ministry of Education's Child Protection Unit on 80085." },
      ],
    },
  ],
  faqs: [
    { q: "What if no one wants to play with the child?", a: "Set up something other children want, such as bubbles or a target game, and put your child in charge of it. It's easier to join a popular activity than to be chosen." },
    { q: "Can a child spend playtime in the library instead?", a: "Yes, when it helps, and ideally with a friend. Agree it as a plan with some days outside, so that it doesn't become a way of never being with others." },
    { q: "How do I support football when a child doesn't follow the rules?", a: "Practise one rule at a time away from the game. Give them a clear job first, such as goalkeeper or taking throw-ins, and brief one teammate to help." },
    { q: "When does an LSA get a break?", a: "Ask before you start. If you cover playtime and lunch every day, someone should be covering you at another time." },
  ],
  sources: ["ncaep", "uaeChildSafety"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["natural-environment-teaching", "modelling-and-video-modelling", "supporting-an-autistic-child-in-class", "generalisation-and-maintenance"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
