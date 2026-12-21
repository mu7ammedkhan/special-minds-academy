import type { Guide } from "./types";

// Down syndrome. Buckley and Bird (1998), Down Syndrome News and Update 1(2):
// visual support, reading as language teaching, working memory. It's an older
// paper, and the guide says so.

export const guide: Guide = {
  slug: "supporting-a-child-with-down-syndrome",
  category: "Supporting children in class",
  title: "How to support a child with Down syndrome in class: a guide for LSAs",
  metaTitle: "Supporting a Child with Down Syndrome in Class",
  description:
    "How an LSA can help a child with Down syndrome learn in a mainstream class: teach with pictures and print, ease the memory load, and expect good behaviour.",
  keywords: ["supporting child with Down syndrome in classroom", "Down syndrome teaching strategies", "Down syndrome mainstream school", "teaching reading Down syndrome", "LSA Down syndrome"],
  answer:
    "Show it as well as saying it. Many children with Down syndrome find it hard to hold spoken information in mind, and learn better with pictures, objects, signs and printed words. Use reading to build language, keep instructions short, practise often, and expect the same behaviour as from classmates. Teach independence from the start, so help doesn't become a habit.",
  keyFacts: [
    { label: "Teach with", value: "Pictures, objects, gestures and printed words" },
    { label: "Harder", value: "Remembering long spoken instructions" },
    { label: "Use reading to", value: "Build speech and vocabulary, not only to read" },
    { label: "Expect", value: "Friendships, class rules and real learning" },
  ],
  sections: [
    {
      id: "learning",
      heading: "How do children with Down syndrome often learn best?",
      blocks: [
        { type: "p", text: "Every child is different, but researchers Sue Buckley and Gillian Bird describe a pattern that's useful to know. Many children with Down syndrome have delays in working memory, the system that holds what you've just heard while you use it. So a spoken instruction may be gone before they can act on it. Their advice is to lean on visual support across the whole curriculum." },
        {
          type: "table",
          caption: "Turning talk into something they can see",
          head: ["Instead of only saying", "Add"],
          rows: [
            ["\"Get your reading book and sit on the carpet\"", "Hold up the book, and point to the carpet"],
            ["\"Three add two\"", "A number line, blocks or digit cards"],
            ["\"Write about your weekend\"", "Word cards to put in order and then copy"],
            ["\"Remember to line up quietly\"", "A picture by the door"],
          ],
        },
      ],
    },
    {
      id: "reading",
      heading: "Why is reading so important?",
      blocks: [
        { type: "p", text: "Printed words stay still, and spoken ones don't. In the same article, Buckley and Bird report that learning to read appeared to help children's language and memory too, and they ask teachers to treat reading as a way of teaching language. The article dates from 1998, so ask the school's specialists for newer guidance as well." },
        {
          type: "list",
          items: [
            "Make short books about things the child has done, with photos.",
            "Start with whole words that matter to them: family names, foods, favourite places.",
            "Build sentences with word cards, and say them together.",
            "Send a few words home to practise, not a long list.",
          ],
        },
      ],
    },
    {
      id: "behaviour",
      heading: "What about behaviour and independence?",
      blocks: [
        { type: "p", text: "Adults often let small things go because the child is charming, or because they feel sorry for them. That's no kindness. A seven-year-old who hugs every visitor needs to learn to wave or shake hands, like everyone else." },
        { type: "p", text: "Be careful with help as well. If you put on the coat, open the snack and carry the bag, the child learns to wait for you. Allow the extra three minutes. [Task analysis](/guides/task-analysis-and-chaining) shows how to teach a routine one step at a time." },
      ],
    },
    {
      id: "health",
      heading: "What should you know about health?",
      blocks: [
        { type: "p", text: "Ask the school and the parents about hearing, eyesight, heart conditions, tiredness and anything the child shouldn't do in PE. Find out where they need to sit to hear and see well, and whether they should be wearing glasses or hearing aids. If the child suddenly stops responding or seems much more tired than usual, tell the teacher that day." },
      ],
    },
  ],
  faqs: [
    { q: "Can children with Down syndrome learn to read?", a: "Many do, and some read as well as classmates. Start with meaningful whole words, keep sessions short and frequent, and connect reading to speaking." },
    { q: "Should I use signs with a child with Down syndrome?", a: "If the speech and language therapist or family uses them, yes. Say the word as you sign it, and make sure other adults and a few classmates know the same signs." },
    { q: "What should I do when a child refuses and sits on the floor?", a: "Stay calm and don't pull them up. Check whether the task was clear and whether they were warned about the change. Offer a small choice, wait, and notice the moment they move." },
    { q: "Is it \"Down syndrome\" or \"Down's syndrome\"?", a: "Both are used. \"Down syndrome\" is common internationally and \"Down's syndrome\" in the UK. Put the child first: \"a child with Down syndrome\"." },
  ],
  sources: ["dseInclusion"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["task-analysis-and-chaining", "visual-supports", "toileting-and-personal-care", "one-to-one-support-and-independence"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
