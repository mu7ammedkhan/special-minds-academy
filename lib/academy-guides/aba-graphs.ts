import type { Guide } from "./types";

// Graphing: IBAO's IBT content, 3.8 (parts of a graph; level, variation, trend;
// visual analysis). The data sets are invented and the sums shown.

export const guide: Guide = {
  slug: "aba-graphs",
  category: "Behaviour, data and practice",
  title: "Reading ABA graphs: level, trend and variability in plain English",
  metaTitle: "How to Read ABA Graphs: Level, Trend, Variability",
  description:
    "How to read and draw an ABA line graph: the parts, what level, trend and variability tell you, worked examples, and the mistakes that make a graph mislead.",
  keywords: ["ABA graphs", "level trend variability", "visual analysis ABA", "how to read ABA graphs", "phase change line", "ABA line graph", "graphing behaviour data"],
  answer:
    "An ABA graph shows behaviour over time so you can see whether a plan is working. Look at three things. Level: is the behaviour generally high or low? Trend: is it going up, down or staying flat? Variability: are the points close together or jumping around? Then compare before and after the change in the plan, which is marked by a vertical line.",
  keyFacts: [
    { label: "Across the bottom", value: "Time: days or sessions" },
    { label: "Up the side", value: "The behaviour: count, rate, minutes or per cent" },
    { label: "Vertical line", value: "Something changed: a new plan, a new class" },
    { label: "Baseline", value: "The data from before the plan started" },
    { label: "Read in order", value: "Level, trend, variability" },
  ],
  sections: [
    {
      id: "three-things",
      heading: "What do level, trend and variability mean?",
      blocks: [
        { type: "p", text: "Here are three pupils, each with five days of calling out in class. All three average 10 a day (50 ÷ 5), and they're doing very differently." },
        {
          type: "table",
          caption: "Same average, three stories",
          head: ["Pupil", "Mon to Fri", "What the graph shows", "What it suggests"],
          rows: [
            ["Amal", "10, 11, 9, 10, 10", "Flat and steady", "Nothing is changing yet"],
            ["Bilal", "16, 13, 10, 7, 4", "Falling steadily", "Something is working. Keep going"],
            ["Chris", "2, 18, 4, 19, 7", "Jumping about", "Find out what's different on Tuesdays and Thursdays"],
          ],
        },
        { type: "p", text: "That's why you graph it. The average hides all of this." },
      ],
    },
    {
      id: "draw-one",
      heading: "How do you draw a simple ABA graph?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Label both lines", body: "Dates or sessions along the bottom, and what you measured up the side: \"calling out per hour\"." },
            { title: "Start the side at zero", body: "Starting at 8 makes a drop from 10 to 9 look enormous." },
            { title: "Plot one point per session", body: "Join them with straight lines." },
            { title: "Leave gaps for missing days", body: "Don't join the line across a sick week as if you knew what happened." },
            { title: "Mark changes", body: "Draw a vertical line on the day something changed and write what it was. Don't join the points across it." },
          ],
        },
      ],
    },
    {
      id: "decide",
      heading: "How do you tell whether a plan is working?",
      blocks: [
        { type: "p", text: "Compare the two sides of the line. A clear change soon after the line, that lasts, is a good sign. If the behaviour was already falling before the plan began, the plan may not be the reason." },
        { type: "p", text: "Look at the direction, too. For a skill, you want the line to go up, and for a harmful behaviour, down. One great day isn't a trend, and neither is one awful one. Your supervisor makes the decision, but you'll often notice first that the line has been flat for two weeks." },
      ],
    },
    {
      id: "misleading",
      heading: "What makes a graph misleading?",
      blocks: [
        {
          type: "list",
          items: [
            "Using counts when sessions differ in length. Use rate.",
            "Mixing prompted and independent answers, so progress looks better than it is.",
            "Two adults with two definitions. The \"change\" may only be a change of staff.",
            "Leaving out bad days. They're the most useful points on the page.",
          ],
        },
        { type: "p", text: "Good graphs start with good data. [Data collection methods](/guides/aba-data-collection-methods) explains which measure to use." },
      ],
    },
  ],
  faqs: [
    { q: "What is a phase change line?", a: "A vertical line on the graph that shows when something changed, such as the start of a new plan. You compare the data on each side of it." },
    { q: "What is baseline data?", a: "The measurements taken before a plan begins. Without them, you can't tell whether anything has changed." },
    { q: "How many data points do you need to see a trend?", a: "More than two, and enough that the direction is clear. The more the points jump around, the more you need." },
    { q: "What is visual analysis in ABA?", a: "Judging the effect of a plan by looking at the graph: its level, trend and variability, and how quickly things changed." },
  ],
  sources: ["ibaoIbtHandbook"],
  checked: "December 2026",
  relatedCourses: ["ibt-training"],
  relatedGuides: ["aba-data-collection-methods", "aba-session-notes", "behaviour-intervention-plan", "ibt-exam"],
  published: "2026-12-21",
  updated: "2026-12-21",
};
