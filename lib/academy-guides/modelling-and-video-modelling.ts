import type { Guide } from "./types";

// Modelling and video modelling: NCAEP 2020, pp.28-29, 91 and 134.

export const guide: Guide = {
  slug: "modelling-and-video-modelling",
  category: "Teaching skills",
  title: "Modelling and video modelling: teaching by showing",
  metaTitle: "Modelling and Video Modelling in ABA: How to Use Them",
  description:
    "How to teach by demonstration: live modelling, five kinds of video modelling, how to film a clip on your phone, and the consent you need before you do.",
  keywords: ["video modelling autism", "modelling ABA", "video modeling examples", "point of view video modelling", "video self-modelling", "peer modelling", "teaching by demonstration"],
  answer:
    "Modelling means showing the learner what to do so they can copy it. You can do it live or on video. Video modelling uses a short clip of someone doing the skill, watched before trying it. It's useful because the clip is identical every time and can be replayed. It suits learners who already copy a little and like screens, and it works best with practice straight after.",
  keyFacts: [
    { label: "Live modelling", value: "You or a classmate shows the skill, there and then" },
    { label: "Video modelling", value: "A short clip, watched just before practice" },
    { label: "Evidence", value: "Both are evidence-based practices in the 2020 NCAEP review: modelling from 28 studies, video modelling from 97" },
    { label: "Needs", value: "The learner's attention and some ability to copy" },
    { label: "Before filming", value: "Written consent, and your employer's rules on phones" },
  ],
  sections: [
    {
      id: "live",
      heading: "How do you model a skill well?",
      blocks: [
        {
          type: "list",
          items: [
            "Get their attention first. A perfect demonstration to someone looking at the window teaches nothing.",
            "Show one thing. Zip up the coat; don't zip, button and find the gloves.",
            "Go slower than normal, and make the important part obvious.",
            "Hand over at once. \"Your turn\" within a second or two.",
            "Praise the attempt, not only the perfect copy.",
          ],
        },
        { type: "p", text: "Classmates are often the best models. A child is more likely to copy how another seven-year-old joins a football game than how you'd do it." },
      ],
    },
    {
      id: "types",
      heading: "What are the types of video modelling?",
      blocks: [
        {
          type: "table",
          caption: "Five types, with a use for each",
          head: ["Type", "What it shows", "Example"],
          rows: [
            ["Adult or peer model", "Someone else doing the skill", "A classmate asking to join a game"],
            ["Self-modelling", "The learner at their best, edited", "Him ordering at the canteen, with the prompts cut out"],
            ["Point of view", "What the learner would see", "Two hands making a sandwich"],
            ["Video prompting", "One step at a time, pausing to do each", "Using the washing machine"],
            ["Video feedback", "The learner's own attempt, watched together", "Looking back at a presentation"],
          ],
        },
      ],
    },
    {
      id: "film",
      heading: "How do you make a video model on a phone?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Choose one skill and one place", body: "\"Asks for a turn on the slide\", at the playground he uses." },
            { title: "Keep it short", body: "Usually under a minute. Plain background, no music, few words." },
            { title: "Show it working", body: "End on the good result: the other child says yes and he gets his turn." },
            { title: "Watch, then do", body: "Play it once or twice right before the real chance, not the night before." },
            { title: "Fade it", body: "Shorten the clip, then watch it every other time, then not at all." },
          ],
        },
        { type: "note", title: "Consent comes first", text: "Get written permission from the family and the school before filming any child, including classmates in the background. IBAO's ethical guidelines ask for written informed consent for video. Use a work device where you can, store clips where your employer says, and never post them." },
      ],
    },
    {
      id: "when-it-fails",
      heading: "What if they watch the video but don't do it?",
      blocks: [
        { type: "p", text: "Check three things. Are they watching the skill, or the dog in the background? Can they do the physical steps? Is there a reason to? If all three are fine, add a small prompt during practice. If a child can't copy live actions yet, teach that first, with simple things like clapping." },
      ],
    },
  ],
  faqs: [
    { q: "Is video modelling effective for autism?", a: "It's one of 28 evidence-based practices in the National Clearinghouse on Autism Evidence and Practice's 2020 review, which counted 97 studies. It won't suit every learner, so check the data." },
    { q: "How long should a video model be?", a: "Short: often under a minute, and one skill per clip. For long routines, use video prompting and show one step at a time." },
    { q: "Do I need special software?", a: "No. A phone camera and basic trimming are enough. Good light, a steady hand and a clear ending matter more." },
    { q: "Is modelling a prompt?", a: "It can be. If you show the action to help with a response you've just asked for, it's a model prompt and needs fading like any other." },
  ],
  sources: ["ncaep", "ibaoEthics"],
  checked: "December 2026",
  relatedCourses: ["ibt-training", "lsa-course"],
  relatedGuides: ["prompting-and-prompt-fading", "visual-supports", "generalisation-and-maintenance", "aba-ethics-for-therapists"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
