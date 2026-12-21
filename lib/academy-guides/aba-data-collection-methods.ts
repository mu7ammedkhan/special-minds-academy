import type { Guide } from "./types";

// Measurement for trainees. Direction of interval-recording error: Fiske and
// Delmolino (2012). Topic list: IBAO's IBT Handbook v5, section 3. Worked
// examples are ours, and their arithmetic is shown.

export const guide: Guide = {
  slug: "aba-data-collection-methods",
  category: "Behaviour, data and practice",
  title: "ABA data collection: which method to use, with worked examples",
  metaTitle: "ABA Data Collection Methods, With Worked Examples",
  description:
    "Frequency, rate, duration, latency, partial and whole interval, momentary time sampling: when to use each, worked examples, and which ones mislead you.",
  keywords: ["ABA data collection", "ABA data collection methods", "partial interval recording", "whole interval recording", "momentary time sampling", "frequency vs rate ABA", "duration vs latency"],
  answer:
    "Choose the method from the question you need answered. How often? Count it: frequency or rate. How long? Time it: duration. How long until they start? Latency. If you can't watch every second, sample it with interval recording. Partial interval overestimates behaviour, whole interval underestimates it, and momentary time sampling has no fixed direction of error.",
  keyFacts: [
    { label: "How often", value: "Frequency, or rate when sessions differ in length" },
    { label: "How long", value: "Duration" },
    { label: "How quickly they start", value: "Latency" },
    { label: "Can't watch all the time", value: "Interval recording or momentary time sampling" },
    { label: "Finished work", value: "Permanent product: count what's left behind" },
    { label: "First step, always", value: "Define the behaviour so two people would score it the same" },
  ],
  sections: [
    {
      id: "define-it",
      heading: "What do you do before you collect any data?",
      blocks: [
        { type: "p", text: "Define the behaviour in words that leave no room for opinion. If two people watching the same video would count differently, the definition needs work." },
        {
          type: "table",
          caption: "Turning a label into a definition",
          head: ["Label", "Definition you can count"],
          rows: [
            ["Aggressive", "Hits another person with an open or closed hand, with enough force to make a sound"],
            ["Off task", "Looks away from the work or teacher for 5 seconds or more"],
            ["Out of seat", "Bottom leaves the chair for more than 2 seconds without permission"],
          ],
        },
      ],
    },
    {
      id: "which-method",
      heading: "Which data collection method should you use?",
      blocks: [
        { type: "p", text: "Start with the question the team is asking, then pick the simplest method that answers it." },
        {
          type: "table",
          caption: "ABA data collection methods compared",
          head: ["Method", "What you record", "Good for", "Not good for"],
          rows: [
            ["Frequency", "Each time it happens", "Behaviours with a clear start and end: requests, hits", "Very fast or very long behaviours"],
            ["Rate", "Count divided by time", "Comparing sessions of different lengths", "Behaviours limited by your instructions"],
            ["Duration", "How long each one lasts", "Crying, staying seated, playing with a friend", "Very short behaviours"],
            ["Latency", "Time from the instruction to the start", "Following instructions, starting work", "Behaviour with no clear cue"],
            ["Partial interval", "Did it happen at any point in the interval?", "Frequent behaviour you want to reduce", "Knowing the true amount"],
            ["Whole interval", "Did it last the entire interval?", "Lasting behaviour you want to increase", "Short behaviours"],
            ["Momentary time sampling", "Is it happening at the end of the interval?", "Watching a group, or while teaching", "Rare or short behaviours"],
            ["Permanent product", "What's left afterwards", "Worksheets, beds made, items sorted", "How it was done, or who helped"],
          ],
        },
      ],
    },
    {
      id: "worked-examples",
      heading: "How do you work out rate, duration and latency?",
      blocks: [
        { type: "p", text: "The sums are simple. The skill is choosing the right one." },
        {
          type: "list",
          items: [
            "Rate. Monday: 12 requests in 60 minutes is 0.2 a minute (12 ÷ 60). Tuesday: 9 requests in 30 minutes is 0.3 a minute (9 ÷ 30). Tuesday's count is lower, but she asked more often.",
            "Duration. Three crying episodes of 4, 6 and 2 minutes make 12 minutes in total, and an average of 4 minutes (12 ÷ 3). In a 60-minute session that's 20% of the time (12 ÷ 60).",
            "Latency. You say \"shoes on\" at 08:00:00 and he reaches for them at 08:00:45. The latency is 45 seconds. How long the shoes take is duration, not latency.",
          ],
        },
      ],
    },
    {
      id: "interval-recording",
      heading: "Why can interval recording mislead you?",
      blocks: [
        { type: "p", text: "Because it samples. You split the session into equal intervals and mark each one yes or no, so the rule you use changes the answer." },
        { type: "p", text: "Say a child hums during a 1-minute observation, split into six 10-second intervals. He hums for 3 seconds in intervals 1, 2 and 3, and for all of interval 5. The true total is 19 seconds, or 32% of the minute (19 ÷ 60)." },
        {
          type: "table",
          caption: "The same minute, scored three ways",
          head: ["Method", "Intervals marked", "Result", "Compared with the true 32%"],
          rows: [
            ["Partial interval", "4 of 6", "67%", "Too high"],
            ["Whole interval", "1 of 6", "17%", "Too low"],
            ["Momentary, if he's humming only as interval 5 ends", "1 of 6", "17%", "Too low this time; it can go either way"],
          ],
        },
        { type: "p", text: "Fiske and Delmolino's 2012 review found the same pattern in research. Partial interval consistently overestimates, whole interval consistently underestimates, and momentary time sampling has no fixed direction of error, which usually makes it the better estimate of how long something lasts." },
        { type: "p", text: "So choose the error that keeps you honest. For a behaviour you want to reduce, partial interval won't let you miss it. For one you want to increase, whole interval won't flatter you." },
      ],
    },
    {
      id: "in-practice",
      heading: "How do you collect data while you're teaching?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Make it easy", body: "A tally counter in your pocket, tape on your sleeve or a clipboard by the table. If it's awkward, you'll stop doing it." },
            { title: "Record at the time", body: "Memory rounds things off and favours the last thing that happened." },
            { title: "Track one or two things", body: "Two accurate measures beat six guesses." },
            { title: "Compare with a colleague", body: "Score the same ten minutes separately, then compare. If you differ, fix the definition." },
            { title: "Graph it", body: "A line on a graph shows whether it's going up, down or nowhere. A folder of tally sheets doesn't." },
          ],
        },
        { type: "p", text: "Write what you saw, even when it makes the session look bad. Analysts change plans because of your data, and tidy data hides a plan that isn't working." },
      ],
    },
  ],
  faqs: [
    { q: "What is the difference between frequency and rate?", a: "Frequency is the count. Rate is the count divided by time, such as 0.2 a minute. Use rate whenever sessions aren't the same length." },
    { q: "What is the difference between duration and latency?", a: "Duration is how long a behaviour lasts. Latency is how long it takes to begin after an instruction or cue." },
    { q: "Does partial interval recording overestimate behaviour?", a: "Yes. A one-second response and a nine-second response both fill the same 10-second interval, so the total comes out too high. Whole interval recording does the opposite." },
    { q: "How do I take data in a busy classroom?", a: "Use momentary time sampling. Set a silent timer for every five minutes, look up when it buzzes, and mark yes or no." },
    { q: "Can I use an app for ABA data?", a: "If your employer has approved it. The data is confidential, so don't keep it in personal apps, notes or messages." },
  ],
  sources: ["fiske", "ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["aba-graphs", "aba-session-notes", "functions-of-behaviour", "ibt-exam"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
