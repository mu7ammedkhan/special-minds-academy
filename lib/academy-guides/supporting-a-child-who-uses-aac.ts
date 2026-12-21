import type { Guide } from "./types";

// AAC. ASHA's early intervention AAC page; NCAEP 2020 lists AAC among its 28
// evidence-based practices (definition p.66).

export const guide: Guide = {
  slug: "supporting-a-child-who-uses-aac",
  category: "Supporting children in class",
  title: "Supporting a child who uses AAC: talkers, picture boards and signs at school",
  metaTitle: "Supporting a Child Who Uses AAC at School",
  description:
    "How an LSA can help a child who communicates with a device, pictures or signs: keep it within reach, show how to use it, wait, and stop testing the child.",
  keywords: ["AAC in the classroom", "how to support AAC user", "AAC teaching assistant", "does AAC stop speech", "communication device school", "PECS classroom", "nonspeaking child school support"],
  answer:
    "Keep the child's device or board within reach all day, use it yourself while you talk, and give plenty of time to answer. AAC, or augmentative and alternative communication, means any way of communicating besides speech, such as pictures, signs or a talking tablet. Research shows it doesn't stop children learning to speak. A speech and language therapist chooses the system.",
  keyFacts: [
    { label: "AAC includes", value: "Gestures, signs, picture boards and speech-generating devices" },
    { label: "Does it stop speech?", value: "No. ASHA says research shows it supports spoken language" },
    { label: "Rule one", value: "Always within reach, including at playtime" },
    { label: "Rule two", value: "You use it too" },
  ],
  sections: [
    {
      id: "model",
      heading: "How do you show a child how to use AAC?",
      blocks: [
        { type: "p", text: "The same way children learn to talk: by seeing other people do it. As you speak, touch one or two key words on their board. You say \"Let's go outside\", and touch GO. You say \"That's funny\", and touch FUNNY. This is called modelling, and you don't ask the child to copy." },
        { type: "p", text: "You'll be slow, and you'll press the wrong thing. That's useful. The child sees that mistakes are allowed." },
      ],
    },
    {
      id: "beyond-requests",
      heading: "What should a child be able to say?",
      blocks: [
        { type: "p", text: "More than \"I want biscuit\". If the only thing on the board is food, the only conversation is about food. Look for chances to do all of these:" },
        {
          type: "table",
          caption: "Reasons to communicate, and where they come up",
          head: ["To say", "Example words", "A good moment"],
          rows: [
            ["No", "stop, don't, finished", "When they've had enough. Then respect it"],
            ["Something's wrong", "hurt, sick, too loud", "Practise when they're well"],
            ["Comment", "funny, yuck, wow", "Story time"],
            ["Ask", "where, who, what", "When something's missing"],
            ["Be with people", "hi, my turn, play", "Playtime"],
            ["Answer in class", "the lesson's key words", "Ask the teacher for them the day before"],
          ],
        },
      ],
    },
    {
      id: "mistakes",
      heading: "What goes wrong with AAC at school?",
      blocks: [
        {
          type: "list",
          items: [
            "It's in the bag, on the shelf or out of battery.",
            "It's taken away because the child \"keeps pressing it\". You wouldn't cover a child's mouth for talking too much.",
            "Adults quiz: \"Show me dog. Show me cat.\" That's a test, not a conversation.",
            "Nobody waits. Counting to ten feels endless, and it's often what the child needs.",
            "Only the LSA knows how it works.",
          ],
        },
        { type: "p", text: "Teach two classmates to use it. They're quicker than adults, and they'll say more interesting things." },
      ],
    },
    {
      id: "speech",
      heading: "Will using AAC stop a child from speaking?",
      blocks: [
        { type: "p", text: "No. The American Speech-Language-Hearing Association says the evidence strongly indicates that AAC doesn't hinder speech, and that it can support it. It also says there's nothing a child must be able to do first. AAC is one of the 28 evidence-based practices in the 2020 US review of autism research." },
        { type: "p", text: "Parents may still worry. Tell them what you've seen, and ask the therapist to talk to them." },
      ],
    },
  ],
  faqs: [
    { q: "What does AAC stand for?", a: "Augmentative and alternative communication. Augmentative means adding to speech, and alternative means used in place of it." },
    { q: "Is PECS a kind of AAC?", a: "Yes. The Picture Exchange Communication System teaches a child to hand over a picture to communicate. It has its own training and steps, so follow the version your team uses." },
    { q: "Can I add words to a child's device?", a: "Ask the speech and language therapist first. Words are usually kept in fixed places so the child can find them, and moving them is like rearranging a keyboard." },
    { q: "What if the child throws the device?", a: "Find out what they were trying to say. Meanwhile, use a strong case and a strap, and keep a paper copy of the board. Don't remove their only way to communicate as a consequence." },
  ],
  sources: ["ashaAac", "ncaep"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["functional-communication-training", "verbal-operants", "visual-supports", "supporting-an-autistic-child-in-class"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
