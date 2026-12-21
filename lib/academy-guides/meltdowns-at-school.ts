import type { Guide } from "./types";

// Meltdowns. National Autistic Society, "Meltdowns - a guide for all audiences"
// (reviewed 14 August 2020).

export const guide: Guide = {
  slug: "meltdowns-at-school",
  category: "Supporting children in class",
  title: "Autistic meltdowns at school: what an LSA should do before, during and after",
  metaTitle: "Meltdowns at School: What an LSA Should Do",
  description:
    "How to spot the early signs of a meltdown in class, what to say and do while it's happening, and how to help the child return without shame. For LSAs and TAs.",
  keywords: ["meltdown at school what to do", "autism meltdown classroom", "meltdown vs tantrum", "how to handle meltdowns in the classroom", "rumble stage autism", "autistic meltdown LSA"],
  answer:
    "Keep everyone safe, reduce noise and demands, say very little and give the child time. A meltdown is a response to being overwhelmed, not bad behaviour, so consequences and reasoning don't help while it's happening. Look for early signs, because that's when you can still prevent it. Afterwards, let the child recover before you ask for anything.",
  keyFacts: [
    { label: "What it is", value: "An intense response to an overwhelming situation" },
    { label: "Best chance to help", value: "The early signs, sometimes called the rumble stage" },
    { label: "During", value: "Space, quiet, few words, time" },
    { label: "After", value: "Recovery first, then notes, then the plan" },
  ],
  sections: [
    {
      id: "tantrum",
      heading: "Is it a meltdown or a tantrum?",
      blocks: [
        { type: "p", text: "The National Autistic Society describes a meltdown as a temporary loss of control when someone is completely overwhelmed. The child may shout, cry, kick or bite. Others go quiet and withdraw, which is easier to miss." },
        { type: "p", text: "A tantrum usually has a goal, and tends to stop when the child gets it or gives up. In class you often can't tell at first. When you aren't sure, treat it as overwhelm: calm and space won't do harm in either case." },
      ],
    },
    {
      id: "early-signs",
      heading: "What are the early signs?",
      blocks: [
        { type: "p", text: "Each child has their own. Pacing, asking the same question again and again, rocking, or going very still are common ones. Write down your child's list and share it with every adult who works with them." },
        {
          type: "table",
          caption: "What to do when you see the first signs",
          head: ["You notice", "Try"],
          rows: [
            ["The room is getting loud", "Ear defenders, or a job that takes the child to the office"],
            ["The same question, over and over", "Point to the answer on the timetable, calmly, each time"],
            ["Pushing work away", "Make the task smaller, or stop it"],
            ["Going still and silent", "Stop talking, and offer the break card"],
          ],
        },
      ],
    },
    {
      id: "during",
      heading: "What should you do during a meltdown?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Check for danger", body: "Move hard or sharp things, and ask the teacher to move the class if needed." },
            { title: "Cut the input", body: "Turn off music, dim the lights and send away anyone who doesn't need to be there." },
            { title: "Say less", body: "One short sentence: \"You're safe. I'm here.\" Then stop." },
            { title: "Give space", body: "Stay near enough to keep them safe, and to the side. Don't touch unless there's danger or you know it helps this child." },
            { title: "Wait", body: "It takes as long as it takes. Asking \"are you ready now?\" can start it again." },
          ],
        },
        { type: "p", text: "Leave the lesson about behaviour for another day. A child in this state can't take it in." },
      ],
    },
    {
      id: "after",
      heading: "What should you do afterwards?",
      blocks: [
        { type: "p", text: "Children are often exhausted, and some are embarrassed. Offer water, a quiet place and something easy. Bring them back to class with a simple job, not an apology in front of everyone." },
        { type: "p", text: "Then record what happened before, during and after. After four or five records, you may see a pattern in the time, the place or the event just before. That's what lets the team change the plan. [Antecedent strategies](/guides/antecedent-strategies) shows what to change." },
      ],
    },
  ],
  faqs: [
    { q: "Should a child be punished after a meltdown?", a: "Punishment won't prevent the next one, because the child wasn't choosing it. If something was broken or someone was hurt, help the child put it right later, when they're calm." },
    { q: "Will giving a break reward the behaviour?", a: "Not if you offer it at the early signs, and teach the child to ask for it. A break that's asked for with a card is a skill." },
    { q: "What if the child hits me?", a: "Move back, protect yourself and get another adult. Report it the same day, even if you aren't hurt. It's information for the plan, and you deserve support too." },
    { q: "What do I tell the other children?", a: "Keep it short: \"He's having a hard time, and he'll be okay. Let's give him space.\" Don't share a diagnosis or any details." },
  ],
  sources: ["nasMeltdowns"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["antecedent-strategies", "positive-handling-in-schools", "functions-of-behaviour", "supporting-an-autistic-child-in-class"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
