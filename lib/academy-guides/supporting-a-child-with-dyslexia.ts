import type { Guide } from "./types";

// Dyslexia. NHS, "Dyslexia in children" (reviewed 11 March 2026). The British
// Dyslexia Association's style guide couldn't be opened, so no font sizes or
// spacing figures are quoted.

export const guide: Guide = {
  slug: "supporting-a-child-with-dyslexia",
  category: "Supporting children in class",
  title: "How to support a child with dyslexia in class: what an LSA can do",
  metaTitle: "Supporting a Child with Dyslexia: Tips for LSAs",
  description:
    "Simple ways to help a child with dyslexia read, write and show what they know: reading aloud, spelling, copying from the board, technology and confidence.",
  keywords: ["supporting dyslexia in the classroom", "dyslexia teaching assistant strategies", "how to help a dyslexic child in class", "dyslexia LSA", "dyslexia signs in children school"],
  answer:
    "Take away the reading and writing load when it isn't the point of the lesson, and support it well when it is. Read instructions aloud, avoid surprise reading in front of the class, give printed notes instead of copying, and accept spoken or typed answers. Dyslexia doesn't affect intelligence, so keep the thinking hard and make the access easier.",
  keyFacts: [
    { label: "What it affects", value: "Mainly reading, writing and spelling" },
    { label: "What it doesn't", value: "Intelligence, says the NHS" },
    { label: "Never", value: "Make them read aloud without warning" },
    { label: "Quick win", value: "Printed notes instead of copying from the board" },
  ],
  sections: [
    {
      id: "signs",
      heading: "What might you notice in class?",
      blocks: [
        {
          type: "list",
          items: [
            "Talks brilliantly about a book, then can't read a page of it",
            "Reads slowly, and loses the meaning by the end of the line",
            "Spells the same word three ways in one paragraph",
            "Mixes up the order of things, such as days of the week",
            "Struggles to plan and organise written work",
            "Becomes the class clown, or goes quiet, whenever reading starts",
          ],
        },
        { type: "p", text: "These are reasons to talk to the teacher, not to name a condition. A specialist teacher or educational psychologist usually does the assessment. For a child who is still learning English, the school will want to look at reading in their first language as well." },
      ],
    },
    {
      id: "tasks",
      heading: "What helps with common classroom tasks?",
      blocks: [
        {
          type: "table",
          caption: "Take away the barrier, keep the thinking",
          head: ["Task", "Instead of", "Try"],
          rows: [
            ["Reading a worksheet", "Handing it over and waiting", "Read it to them, and let them mark the key words"],
            ["Copying from the board", "Copying everything", "A printed copy, with gaps for the important words"],
            ["Reading aloud", "Going round the class", "Ask privately, or let them practise one paragraph the day before"],
            ["Writing a story", "\"Write a page\"", "Tell it first, record it, then write the best part"],
            ["Spelling", "Twenty words a week", "Five useful words, practised little and often"],
            ["Tests", "Same paper, same time", "Ask the teacher about a reader or extra time"],
          ],
        },
      ],
    },
    {
      id: "technology",
      heading: "Which technology helps?",
      blocks: [
        { type: "p", text: "Most of it is already on the school's tablets: text read aloud, dictation, and settings that change text size, spacing and background colour. Let the child choose what's comfortable. Teach one tool at a time, in a lesson where nothing depends on it, so it's ready when it does." },
      ],
    },
    {
      id: "confidence",
      heading: "How do you protect their confidence?",
      blocks: [
        { type: "p", text: "By seven or eight, many children with reading difficulties have decided they're stupid. You'll hear it in jokes. Be specific about what they're good at, and mean it: \"You were the only one who asked why the bridge didn't fall.\"" },
        { type: "p", text: "Mark for one thing at a time. If the goal was ideas, comment on the ideas. A page covered in spelling corrections tells a child not to write so much next time. [How to adapt classwork](/guides/adapting-classwork) has more examples." },
      ],
    },
  ],
  faqs: [
    { q: "Can an LSA teach a dyslexic child to read?", a: "You can practise what the teacher or specialist has planned, often and well. Choosing a reading programme is their job. Regular short practice is one of the most useful things you can offer." },
    { q: "Do coloured overlays help with dyslexia?", a: "Some children say they find them more comfortable, and there's no harm in trying one. An overlay doesn't teach reading, so it shouldn't take the place of good reading teaching." },
    { q: "Is dyslexia the same in Arabic and English?", a: "A child can have difficulty in both, but it may look different because the two writing systems work differently. If you support a bilingual child, share what you see with both language teachers." },
    { q: "Can dyslexia cause behaviour problems?", a: "The NHS says frustration can sometimes lead to disruptive behaviour, or make a child withdrawn. If problems keep starting when reading starts, tell the teacher." },
  ],
  sources: ["nhsDyslexia"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["adapting-classwork", "one-to-one-support-and-independence", "developmental-language-disorder-in-class", "how-to-read-an-iep"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
