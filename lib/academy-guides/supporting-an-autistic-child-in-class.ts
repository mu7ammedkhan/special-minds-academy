import type { Guide } from "./types";

// Supporting an autistic child in class. CDC signs and symptoms page (reviewed 3
// December 2026) and the 2020 NCAEP review's list of evidence-based practices.

export const guide: Guide = {
  slug: "supporting-an-autistic-child-in-class",
  category: "Supporting children in class",
  title: "How to support an autistic child in a mainstream class: a guide for LSAs",
  metaTitle: "Supporting an Autistic Child in Class: LSA Guide",
  description:
    "Practical ways an LSA can support an autistic child in a mainstream classroom: instructions, changes, noise, group work and friendships, with what to avoid.",
  keywords: ["supporting autistic child in classroom", "autism in mainstream school strategies", "LSA autism support", "teaching assistant autism strategies", "shadow teacher autism"],
  answer:
    "Make the day predictable, make instructions short and visual, and reduce what overwhelms the child. Give them time to respond, use their interests, and teach the skills other children pick up by watching, such as joining a game. Don't insist on eye contact or stillness. Every autistic child is different, so start with this child's plan and what they show you.",
  keyFacts: [
    { label: "Start with", value: "A predictable day and clear, short instructions" },
    { label: "Allow", value: "Movement, fidgeting and looking away while listening" },
    { label: "Teach directly", value: "Asking for help, asking for a break, joining in" },
    { label: "Use", value: "The child's interests, as a way into the lesson" },
  ],
  sections: [
    {
      id: "what-you-see",
      heading: "What might you see in class, and what helps?",
      blocks: [
        { type: "p", text: "Autism affects social communication, and often comes with strong interests, a need for routine and unusual reactions to sound, light or touch. No child has every feature." },
        {
          type: "table",
          caption: "Common classroom moments",
          head: ["What you see", "What may be going on", "Try"],
          rows: [
            ["Doesn't start when the class is told to", "Didn't realise \"everyone\" included them", "Say their name first, then one instruction"],
            ["Looks at the window during a story", "Listening may be easier without looking", "Ask a question about the story before you correct it"],
            ["Upset when the timetable changes", "Lost track of what happens next", "Show the change on the timetable, early"],
            ["Covers ears in assembly", "The sound hurts or is too much", "Sit by the door, use ear defenders, or join late"],
            ["Repeats lines from a film", "May be calming, or trying to say something", "Look at what's happening around them when they say it"],
            ["Corrects the teacher", "Accuracy matters more than the social rule", "Agree a private way to share the fact"],
          ],
        },
      ],
    },
    {
      id: "instructions",
      heading: "How should you give instructions?",
      blocks: [
        {
          type: "list",
          items: [
            "Say what to do, not what to stop. \"Feet on the floor\" is clearer than \"stop that\".",
            "Use fewer words. \"Book, pencil, table\" beats a long sentence.",
            "Mean what you say. \"Can you sit down?\" is a question, and \"no\" is a fair answer.",
            "Wait ten seconds before you repeat it, and use the same words when you do.",
            "Avoid sayings such as \"pull your socks up\", or explain them.",
          ],
        },
        { type: "p", text: "Back it up with something they can see. [Visual supports](/guides/visual-supports) covers timetables, first-then boards and timers." },
      ],
    },
    {
      id: "group-work",
      heading: "How do you help with group work and friendships?",
      blocks: [
        { type: "p", text: "Give the child a job with clear edges, such as timekeeper, or the one who finds the pictures. \"Work together\" is too vague for anyone. Choose one or two patient classmates, and help them as much as you help the child." },
        { type: "p", text: "Peer support, visual supports, modelling and reinforcement are all on the list of 28 evidence-based practices in the 2020 national review of autism research in the United States. [Helping a child join in at playtime](/guides/helping-a-child-at-playtime) covers the harder half of the day." },
      ],
    },
    {
      id: "avoid",
      heading: "What should you avoid?",
      blocks: [
        {
          type: "list",
          items: [
            "Making a child look at you. You want attention, and that isn't the same as eye contact.",
            "Stopping harmless movements such as rocking or hand flapping.",
            "Taking away a favourite topic as a punishment.",
            "Talking about the child in front of them, as if they can't hear.",
            "Assuming a quiet child is fine. Some hold it together all day, and fall apart at home.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "Should I say \"autistic child\" or \"child with autism\"?", a: "Ask the child or the family which they prefer, and use that. Many autistic adults prefer \"autistic person\". In the UAE you'll also hear \"student of determination\" in schools and official documents." },
    { q: "Do autistic children need one-to-one support?", a: "Some do, for part or all of the day, and many don't. It depends on what this child needs to take part safely, and it should be reviewed as they progress." },
    { q: "How do I support an autistic child who doesn't speak?", a: "Give them a way to communicate that's always within reach, and use it yourself. [Supporting a child who uses AAC](/guides/supporting-a-child-who-uses-aac) explains how." },
    { q: "Do LSAs need ABA training to support autistic children?", a: "It isn't always required. It does give you practical tools: how to prompt, reinforce, prevent problems and record progress. Good training also teaches you when to step back." },
  ],
  sources: ["cdcAutism", "ncaep"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["visual-supports", "meltdowns-at-school", "supporting-a-child-with-adhd-in-class", "supporting-a-child-who-uses-aac"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
