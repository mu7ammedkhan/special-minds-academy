import type { Guide } from "./types";

// Physical intervention. ADEK Student Behavior Policy v1.3 (November 2025):
// definition p.4, forbidden actions p.11, Head of Inclusion p.14, section 4.8
// p.15.

export const guide: Guide = {
  slug: "positive-handling-in-schools",
  category: "Supporting children in class",
  title: "Can an LSA hold or restrain a child? Positive handling rules in UAE schools",
  metaTitle: "Can an LSA Restrain a Child? Positive Handling Rules",
  description:
    "When staff may physically intervene with a child, what Abu Dhabi's ADEK allows and forbids, what to do before and after, and how to avoid getting to that point.",
  keywords: ["can a teaching assistant restrain a child", "positive handling schools", "ADEK behaviour policy restraint", "physical intervention SEN", "restraint in schools UAE", "ADEK student behavior policy"],
  answer:
    "Only as a last resort, to stop a child hurting themselves or someone else, with the least force needed, and never as a punishment. That's the rule in Abu Dhabi under ADEK's Student Behavior Policy. Elsewhere, follow your school's own policy. Ask for training before you need it, call another adult if you can, and report it the same day.",
  keyFacts: [
    { label: "When", value: "Immediate danger, after other options" },
    { label: "How much", value: "The minimum force needed, for the shortest time" },
    { label: "Never", value: "As punishment, or to make a child comply" },
    { label: "Policy", value: "ADEK Student Behavior Policy, version 1.3, November 2025" },
  ],
  sections: [
    {
      id: "adek-rules",
      heading: "What does ADEK allow in Abu Dhabi?",
      blocks: [
        { type: "p", text: "The policy calls it positive handling: the least intrusive physical contact, used only when nothing else will prevent harm. It ranges from guiding an injured child by the arm to holding a child who is violently hurting another. For staff to do it:" },
        {
          type: "list",
          items: [
            "The student should be in immediate danger of harming themselves or others, and you should have good grounds for believing it.",
            "Use only the minimum force needed to prevent the harm.",
            "Make every effort to get another adult there first, to help or to witness.",
            "Think about the student's vulnerabilities, such as sight, hearing, mobility or a medical condition.",
            "Stop as soon as the danger has passed, and let the student regain control.",
          ],
        },
        { type: "p", text: "Using force as punishment is treated as maltreatment, and the policy calls it unlawful." },
      ],
    },
    {
      id: "forbidden",
      heading: "What are schools forbidden to do?",
      blocks: [
        { type: "p", text: "ADEK's list of banned disciplinary actions includes several that sometimes get used with children with additional needs and called \"strategies\":" },
        {
          type: "list",
          items: [
            "Any physical punishment, however slight",
            "Locking a student in",
            "Stopping a student from using the toilet, or having food or water",
            "Threats, verbal abuse, mocking or insulting, in private or in public",
            "Punishing a whole group for one student's behaviour",
            "Sharing personal information about a student without consent",
          ],
        },
        { type: "p", text: "If a plan you've been given includes any of these, don't carry it out. Take it to the head of inclusion." },
      ],
    },
    {
      id: "before",
      heading: "What should you try first?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Move other people, not the child", body: "Taking the class to the other side of the room is often safer than moving one upset child." },
            { title: "Move the objects", body: "Clear chairs, scissors and hot drinks." },
            { title: "Give space and time", body: "Step back, turn sideways and stop talking." },
            { title: "Remove the demand", body: "The worksheet can wait." },
            { title: "Call for help early", body: "Use the signal agreed with the office, before it's an emergency." },
          ],
        },
        { type: "p", text: "[Supporting a child through a meltdown at school](/guides/meltdowns-at-school) covers this in more detail." },
      ],
    },
    {
      id: "after",
      heading: "What happens afterwards?",
      blocks: [
        { type: "p", text: "Check everyone for injuries. Tell the teacher and a senior leader immediately, and write down what happened: the time, what led to it, what you tried, how you held the child, for how long, and who saw it. The parents need to hear it from the school that day." },
        { type: "p", text: "Then look at the plan. If a child has been held once, the plan needs changing. ADEK expects schools to use a learning plan or a risk assessment when a student's needs make it hard for them to control their behaviour." },
      ],
    },
  ],
  faqs: [
    { q: "Can I hold a child's hand to stop them running into the road?", a: "Yes. Stopping immediate danger is what the exception is for. Use no more force than you need, let go once the child is safe, and tell the school if it happened on their time." },
    { q: "Can I physically move a child who refuses to leave the room?", a: "Not just because they're refusing. If nobody is in danger, wait, reduce the demand and get help. Moving the other children is often the better choice." },
    { q: "Do I need training before I can physically intervene?", a: "You should ask for it. If a child's plan includes any physical intervention, don't use it until someone qualified has trained you and the parents and school have agreed it." },
    { q: "Is hand-over-hand help the same as restraint?", a: "No, but it's still touch. Guiding a hand to teach a skill should be gentle, agreed in the plan, and stopped if the child pulls away." },
  ],
  sources: ["adekBehaviour"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["meltdowns-at-school", "child-protection-for-lsas-uae", "behaviour-intervention-plan", "antecedent-strategies"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
