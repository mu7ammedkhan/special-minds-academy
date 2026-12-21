import type { Guide } from "./types";

// DTT for trainees. Definition: NCAEP 2020 (p.28). The 10-step checklist
// follows IBAO's own Candidate Skills Testing example (IBT Handbook v5, 8.2).

export const guide: Guide = {
  slug: "discrete-trial-training",
  category: "Teaching skills",
  title: "Discrete trial training (DTT): how to run a trial, step by step",
  metaTitle: "Discrete Trial Training (DTT): Step-by-Step Guide",
  description:
    "How to run a discrete trial: the instruction, response, consequence and pause, with a sample script, what to do after a mistake, and when to use NET.",
  keywords: ["discrete trial training", "DTT ABA", "how to run a discrete trial", "DTT steps", "DTT vs NET", "discrete trial example", "DTT data sheet"],
  answer:
    "Discrete trial training (DTT) teaches a skill through short, repeated practice. Each trial has four parts: you give an instruction, the learner responds, you follow with a planned consequence, and there's a short pause before the next one. It suits skills with a clear right answer, such as naming, matching and copying, and it works best alongside teaching in everyday activities.",
  keyFacts: [
    { label: "Parts of a trial", value: "Instruction, response, consequence, pause" },
    { label: "Best for", value: "New skills with a clear right answer" },
    { label: "Evidence", value: "One of 28 evidence-based practices in the 2020 NCAEP autism review, from 38 studies" },
    { label: "In the IBT", value: "On IBAO's required content list, and a common choice for a skills test" },
    { label: "Pairs with", value: "Natural environment teaching (NET), so the skill is used in real life" },
  ],
  sections: [
    {
      id: "what-it-is",
      heading: "What is a discrete trial?",
      blocks: [
        { type: "p", text: "It's one small teaching turn with a clear start and end. The learner gets lots of chances to practise, and knows straight away whether they got it right." },
        {
          type: "table",
          caption: "One trial, taken apart",
          head: ["Part", "What it is", "Example"],
          rows: [
            ["Instruction (SD)", "Short, clear, said once", "\"Touch red.\""],
            ["Prompt, if needed", "Help given with or just after the instruction", "You point to the red card"],
            ["Response", "What the learner does", "She touches the red card"],
            ["Consequence", "Reinforcement if correct, correction if not", "\"Yes, red!\" and a turn with the spinner"],
            ["Pause", "A few seconds before the next trial", "You write down the result and set out the cards again"],
          ],
        },
      ],
    },
    {
      id: "steps",
      heading: "How do you run a discrete trial?",
      blocks: [
        { type: "p", text: "The same way each time. IBAO's handbook gives a similar 10-step checklist as an example of a skills test, so practising it this way helps you there too." },
        {
          type: "steps",
          items: [
            { title: "Get ready", body: "Set out only the materials you need. Have the reinforcer and data sheet within reach." },
            { title: "Get their attention", body: "Wait until they're looking or settled. Don't demand eye contact." },
            { title: "Give the instruction once", body: "Few words, normal voice. Say \"touch red\", not \"can you show me which one is red, please, sweetheart?\"" },
            { title: "Wait", body: "Give about 3 to 5 seconds, or whatever the plan says. Silence is part of the teaching." },
            { title: "Respond straight away", body: "Correct: praise and the reinforcer, within a second or two. Incorrect or no answer: use the correction in the plan." },
            { title: "Record it", body: "Mark correct, incorrect or prompted before you move on." },
            { title: "Reset and pause", body: "Clear the cards and put them back in new places, so they can't learn the position." },
          ],
        },
      ],
    },
    {
      id: "mistakes-by-the-learner",
      heading: "What do you do when the learner gets it wrong?",
      blocks: [
        { type: "p", text: "Stay neutral, help them get it right, then give them another go. A common correction goes like this:" },
        {
          type: "list",
          ordered: true,
          items: [
            "Say nothing negative. Remove the materials for a moment.",
            "Give the instruction again, with a prompt straight away so they succeed.",
            "Praise lightly. Save the best reinforcer for independent answers.",
            "Do an easy trial they already know.",
            "Ask the first one again without the prompt.",
          ],
        },
        { type: "p", text: "If they get it wrong two or three times in a row, stop and look at the task. It may be too hard, the reinforcer may have worn off, or they may be tired. Your supervisor's plan says which correction to use." },
      ],
    },
    {
      id: "dtt-vs-net",
      heading: "What's the difference between DTT and natural environment teaching?",
      blocks: [
        { type: "p", text: "DTT is led by the adult and repeats a skill at a table or in a set place. Natural environment teaching (NET) follows the child's interest during play, meals or a walk. Most good programmes use both." },
        {
          type: "table",
          caption: "Teaching the word \"red\" in DTT and in NET",
          head: ["", "DTT", "NET"],
          rows: [
            ["Who starts", "The therapist", "The child's interest"],
            ["Example", "\"Touch red\", ten times, with cards", "He reaches for the red car: \"Red car! Red or blue?\""],
            ["Reward", "Chosen for the session", "The thing itself: he gets the car"],
            ["Strength", "Lots of practice, clear data", "The skill is used where it's needed"],
            ["Risk", "Learned at the table only", "Fewer chances to practise"],
          ],
        },
      ],
    },
    {
      id: "keeping-it-human",
      heading: "How do you keep DTT from feeling robotic?",
      blocks: [
        {
          type: "list",
          items: [
            "Keep sets short, five to ten trials, with play in between.",
            "Mix easy, known questions with new ones.",
            "Let the child choose the order, the seat or the reward.",
            "Watch for \"no\": turning away, pushing materials, going quiet. Stop, and find out why.",
            "Move the skill off the table quickly. If she can name red on a card, look for red at lunch.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "What are the steps of DTT?", a: "Instruction, response, consequence and a short pause. Many plans add a prompt between the instruction and the response while the skill is new." },
    { q: "What does SD mean in ABA?", a: "Discriminative stimulus: the signal that a certain response will be reinforced now. In DTT it's usually your instruction, such as \"touch red\"." },
    { q: "How many trials should I run?", a: "The plan sets it. Short sets with breaks usually work better than one long block, especially for young children." },
    { q: "Is DTT only for autistic children?", a: "No. The method suits many learners who benefit from small steps and repeated practice. The review we cite looked at autism research in particular." },
    { q: "Is DTT outdated?", a: "It's still an evidence-based practice in the 2020 review. What has changed is how it's used: shorter, more flexible, with the child's consent in mind and combined with teaching in everyday activities." },
  ],
  sources: ["ncaep", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["natural-environment-teaching", "prompting-and-prompt-fading", "generalisation-and-maintenance", "ibt-exam"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
