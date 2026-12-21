import type { Guide } from "./types";

// Developmental language disorder. NIDCD (US National Institutes of Health) fact
// sheet.

export const guide: Guide = {
  slug: "developmental-language-disorder-in-class",
  category: "Supporting children in class",
  title: "Developmental language disorder (DLD) in class: signs and support for LSAs",
  metaTitle: "Developmental Language Disorder (DLD): Class Support",
  description:
    "DLD affects about 1 in 14 children in kindergarten and is easy to mistake for bad behaviour. What it looks like in class, and what an LSA can do every day.",
  keywords: ["developmental language disorder classroom", "DLD support strategies", "DLD signs school", "DLD vs EAL", "language disorder bilingual children", "DLD teaching assistant"],
  answer:
    "Developmental language disorder (DLD) makes it hard to understand and use language, and it isn't explained by hearing loss or autism. In class it can look like not listening. Help by using short sentences, showing as well as telling, teaching key words before the lesson, checking understanding, and giving extra time to answer. A speech and language therapist assesses it.",
  keyFacts: [
    { label: "How common", value: "About 1 in 14 children in kindergarten (NIDCD, US)" },
    { label: "Often mistaken for", value: "Shyness, not listening or bad behaviour" },
    { label: "Caused by two languages?", value: "No. Learning more than one language doesn't cause DLD" },
    { label: "Who assesses", value: "A speech and language therapist" },
  ],
  sections: [
    {
      id: "signs",
      heading: "What does DLD look like in class?",
      blocks: [
        {
          type: "table",
          caption: "How it looks, and what may be behind it",
          head: ["It looks like", "It may be"],
          rows: [
            ["Ignoring instructions", "Only the last few words were understood"],
            ["\"Dunno\" to every question", "They know, but can't find the words in time"],
            ["Always copying a neighbour", "Working out what the task is"],
            ["A story nobody can follow", "Difficulty putting events in order"],
            ["Taking jokes literally", "Trouble with figurative language"],
            ["Losing their temper in arguments", "Classmates are faster with words"],
          ],
        },
        { type: "p", text: "The US National Institute on Deafness and Other Communication Disorders points out that a child may not follow directions because they don't understand them, while adults see misbehaviour. That's the most useful thing to remember about DLD." },
      ],
    },
    {
      id: "help",
      heading: "What can you do every day?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Teach words before the lesson", body: "Pick three words the lesson depends on. Say them, show a picture and use them in a sentence together." },
            { title: "Shorten and pause", body: "\"Get your book. (Pause.) Turn to page nine.\" One idea at a time." },
            { title: "Show it", body: "Point, draw, act it out or hold up the object." },
            { title: "Check without \"do you understand?\"", body: "Everyone says yes to that. Try \"show me what you'll do first\"." },
            { title: "Give time to answer", body: "Count to ten. Then offer a choice: \"Was it hot or cold?\"" },
            { title: "Repeat back, a little better", body: "He says \"him goed home\". You say \"Yes, he went home\". No correction, just a good example." },
          ],
        },
      ],
    },
    {
      id: "bilingual",
      heading: "Is it DLD, or are they still learning English?",
      blocks: [
        { type: "p", text: "It's a common question in the UAE, where many children learn in their second or third language. A child who is new to English will usually be fine in their home language. With DLD, the difficulty shows in every language the child speaks." },
        { type: "p", text: "So ask the parents how the child talks at home compared with brothers, sisters or cousins. Pass the answer to the teacher. And don't advise a family to drop their home language: the NIDCD says that learning more than one language isn't harmful for a child with DLD." },
      ],
    },
    {
      id: "refer",
      heading: "When should you raise it?",
      blocks: [
        { type: "p", text: "When a child has been in the class for a term, gets good support, and still struggles to follow what's said or explain what they mean. Give the teacher examples of what was said and what the child did. Many children with DLD later have trouble with reading, writing and word problems in maths, so it's worth raising early." },
      ],
    },
  ],
  faqs: [
    { q: "What's the difference between DLD and a speech problem?", a: "Speech is how sounds are made. Language is understanding words and putting them together. A child with DLD may speak clearly and still struggle to follow or explain things." },
    { q: "Do children grow out of DLD?", a: "Not usually. The NIDCD says its effects continue into adulthood, although it changes with age. Support helps at any age, and earlier is better." },
    { q: "Can a child have DLD and dyslexia?", a: "Yes. Some children with DLD show signs of dyslexia, and reading problems are common in older children with DLD." },
    { q: "Is DLD the same as autism?", a: "No. Autism includes differences in social communication along with repetitive behaviours or strong interests. DLD is a language difficulty that isn't explained by autism." },
  ],
  sources: ["nidcdDld"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["supporting-a-child-with-dyslexia", "visual-supports", "selective-mutism-at-school", "adapting-classwork"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
