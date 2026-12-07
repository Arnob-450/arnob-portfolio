/**
 * journey.js
 * Milestones for the "My journey" timeline, oldest first.
 * `tag` is the short label shown beside the dot. Edit freely; set `live: true`
 * on the item that is still in progress (shown with the amber marker).
 */

export const journey = [
  {
    id: "university",
    tag: "University",
    title: "Started Software Engineering",
    description:
      "Began a BSc in Software Engineering at Daffodil International University, learning programming, software concepts and how technology fits together.",
  },
  {
    id: "academic",
    tag: "Academic",
    title: "Projects and practical learning",
    description:
      "Worked through university lab projects in OOP, databases and web engineering, building the technical foundations I use today.",
  },
  {
    id: "building",
    tag: "Self-taught",
    title: "Shipping real web apps",
    description:
      "Built and deployed SunCart, Dragon News, Books Vibe and Digitools with React, Next.js, Node.js and MongoDB.",
  },
  {
    id: "olympiad",
    tag: "Jul 2025",
    title: "DIU Mathematics Olympiad",
    description:
      "Took part in the preliminary round of the Summer 2025 Olympiad organized by the DIU Mathematical Society.",
  },
  {
    id: "sql-seminar",
    tag: "Apr 2026",
    title: "SQL certificate and career seminar",
    description:
      "Completed Intellipaat's SQL certification and volunteered at the SWE department's Career Planning Roadmap seminar.",
  },
  {
    id: "ongoing",
    tag: "Ongoing",
    title: "Learning and exploring",
    description:
      "Now in my 7th semester, continuing to explore technology, gaming and new opportunities.",
    live: true,
  },
];

export default journey;
