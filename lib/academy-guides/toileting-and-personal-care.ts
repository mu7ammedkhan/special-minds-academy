import type { Guide } from "./types";

// Toileting and personal care at school. ADEK Inclusion Policy v1.3 p.9 (personal
// care is an Individual Assistant's work; child protection training) and Student
// Behavior Policy v1.3 p.11 (no refusing the toilet). No school regulator text we
// read sets out a personal care procedure, so the steps are good practice, and
// the guide says to follow the school's own.

export const guide: Guide = {
  slug: "toileting-and-personal-care",
  category: "Supporting children in class",
  title: "Toileting and personal care at school: dignity, safety and teaching independence",
  metaTitle: "Toileting and Personal Care at School: LSA Guide",
  description:
    "How to help a child with toileting and personal care at school: what to agree first, how to protect the child's dignity and yourself, and how to teach the skill.",
  keywords: ["toileting support at school", "personal care LSA", "intimate care school", "toilet training special needs school", "shadow teacher toileting", "teaching toileting autism"],
  answer:
    "Get a written plan agreed by the parents and the school before you help a child with personal care. It should say who helps, where, what with and what's recorded. Tell the child what you're doing, let them do each part they can, and protect their privacy. Report any mark, pain or change the same day. The goal is for them to manage alone.",
  keyFacts: [
    { label: "Before you start", value: "A written plan, parents' consent and training" },
    { label: "During", value: "Explain, ask, and let the child do what they can" },
    { label: "Record", value: "Time, what help was given, anything unusual" },
    { label: "Never", value: "Refuse or delay the toilet as a consequence" },
  ],
  sections: [
    {
      id: "agree",
      heading: "What should be agreed before you start?",
      blocks: [
        {
          type: "list",
          items: [
            "Who helps, and who covers when they're away",
            "Whether the family has a preference about a man or a woman helping",
            "Which toilet, and how the child's privacy is kept",
            "What another adult needs to know, such as \"we're going, back in ten minutes\"",
            "The words, signs or pictures the child uses",
            "Gloves, wipes, spare clothes, and where used items go",
            "What gets written down, and who reads it",
          ],
        },
        { type: "p", text: "In Abu Dhabi, ADEK's policy lists personal care as a reason for a school to ask parents for an Individual Assistant, and says that person must be trained in the school's child protection procedures. If nobody has mentioned personal care and you find you're expected to do it, stop and ask for the plan." },
      ],
    },
    {
      id: "dignity",
      heading: "How do you protect a child's dignity?",
      blocks: [
        {
          type: "table",
          caption: "Small things that matter",
          head: ["Avoid", "Do"],
          rows: [
            ["\"Do you need a wee?\" across the classroom", "Show the card, or use a quiet signal"],
            ["Talking to another adult over the child's head", "Talk to the child about what you're doing"],
            ["Undressing them without warning", "\"I'm going to help with your button. Ready?\""],
            ["Showing disgust", "A calm face, and the same routine each time"],
            ["Sending home a clear bag of wet clothes", "A plain bag, handed over privately"],
          ],
        },
        { type: "p", text: "It also protects the child in another way. Children who are used to being asked, and whose \"no\" is noticed, are better able to tell when something isn't right." },
      ],
    },
    {
      id: "teach",
      heading: "How do you teach a child to manage alone?",
      blocks: [
        { type: "p", text: "Write out the routine: door, trousers down, sit, wipe, trousers up, flush, wash, dry. Then find the step where the child gets stuck and teach that one. Everything else, they do." },
        {
          type: "steps",
          items: [
            { title: "Agree one routine with home", body: "The same words, order and pictures in both places." },
            { title: "Go at regular times", body: "Use what the notes show about when they usually need to go." },
            { title: "Put pictures on the wall", body: "Then point to the next picture instead of telling them." },
            { title: "Praise the step, quietly", body: "\"You pulled them up yourself.\"" },
            { title: "Step outside sooner", body: "Wait by the sink, then outside the door, when it's safe." },
          ],
        },
        { type: "p", text: "[Task analysis and chaining](/guides/task-analysis-and-chaining) explains how to choose which step to teach first." },
      ],
    },
    {
      id: "accidents",
      heading: "What should you do about accidents and worries?",
      blocks: [
        { type: "p", text: "Deal with accidents quickly, kindly and without comment. Never make a child wait for the toilet or refuse it to teach a lesson. ADEK's behaviour policy bans using the toilet, food or water as a punishment." },
        { type: "p", text: "Several accidents in a child who was dry can mean illness, constipation, anxiety or something else that needs looking at, so tell the teacher and the nurse. If you see a mark, or the child shows pain or fear, follow [the child protection steps](/guides/child-protection-for-lsas-uae) that day." },
      ],
    },
  ],
  faqs: [
    { q: "Can I refuse to do personal care?", a: "Ask what your contract and job description say. If it isn't in them, or you haven't been trained, raise it with your employer. Don't leave a child wet or dirty while it's being sorted out." },
    { q: "Do there need to be two adults present?", a: "Follow the school's policy. Many schools have one adult help, to protect the child's privacy, while another adult knows where they are and why." },
    { q: "Can a child start school if they aren't toilet trained?", a: "Ask the school, because it depends on their policy and the child's needs. For a child with additional needs, toileting can be written into the support plan." },
    { q: "Should I help an older child of the opposite sex?", a: "Raise it with the school and family before it happens. As children get older, their own wishes matter more. The plan should name someone the child and the family are comfortable with." },
  ],
  sources: ["adekInclusion", "adekBehaviour"],
  checked: "December 2026",
  relatedCourses: ["lsa-course", "ibt-training"],
  relatedGuides: ["task-analysis-and-chaining", "child-protection-for-lsas-uae", "one-to-one-support-and-independence", "talking-to-parents-as-an-lsa"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
