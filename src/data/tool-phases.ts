/**
 * The tools hub: phases in order, the tool each phase leads with, and the question each tool answers.
 * `mark` is the small drawing: rows of squares, "#" ink, "o" the finding, "-" pale, "." empty.
 */
export interface HubTool {
  slug: string;
  title: string;
  question: string;
  mark: string[];
}

export interface HubPhase {
  id: string;
  label: string;
  description: string;
  lead: HubTool;
  others: HubTool[];
}

export const hubPhases: HubPhase[] = [
  {
    id: "diagnose",
    label: "Diagnose",
    description: "Find out what is really happening before you change anything.",
    lead: {
      slug: "portfolio-flow",
      title: "Portfolio Flow Diagnostics",
      question: "Why does everything take so long to finish?",
      mark: ["....o..", "....o..", "..#.o..", "#.#.#.-", "#.#.#.-"],
    },
    others: [
      {
        slug: "path-to-value",
        title: "Path to Value",
        question: "Which improvements are worth doing first?",
        mark: ["ooo....", "ooo.##.", "ooo.##.", "ooo.##.", "ooo.##."],
      },
      {
        slug: "change-pulse",
        title: "Change Readiness Pulse",
        question: "Will people use it after go-live?",
        mark: ["#......", "#.#...#", "#.#.#.#", "#.#.#.#", "#.#o#.#"],
      },
      {
        slug: "ai-readiness",
        title: "AI Integration Readiness",
        question: "Could we run AI beyond a pilot?",
        mark: ["##oo---", "######-", "####---", "####---", "######-"],
      },
    ],
  },
  {
    id: "design",
    label: "Design",
    description: "Set the system up to suit the work, whether it is new or already running.",
    lead: {
      slug: "vendor-map",
      title: "Vendor Ecosystem Mapper",
      question: "Who owns the gaps between our vendors?",
      mark: ["##.-.##", "##...##", "o.....-", "##...##", "##.o.##"],
    },
    others: [
      {
        slug: "governance",
        title: "Governance Configurator",
        question: "Who should decide what?",
        mark: ["......#", "...o..-", "...o..-", "o.....-", "#......"],
      },
      {
        slug: "demand",
        title: "Demand Management Designer",
        question: "How should new work get in, and what should wait?",
        mark: ["#.#.#.#", ".#.#.#.", "..#o#..", "...#...", "...#..."],
      },
      {
        slug: "team-topology",
        title: "Team Topology Advisor",
        question: "Are our teams shaped around the work?",
        mark: ["####.#.", "####.#.", "####.#.", ".......", "###oooo"],
      },
      {
        slug: "cadence",
        title: "Delivery Cadence Designer",
        question: "Which meetings do we need, and when?",
        mark: ["#######", ".......", "#..#..#", ".......", "......o"],
      },
    ],
  },
  {
    id: "build",
    label: "Build",
    description: "Give people the skills and signals they need to run it well.",
    lead: {
      slug: "metrics",
      title: "Delivery Metrics Selector",
      question: "Which few numbers should we watch?",
      mark: ["####..#", "----..#", "----..#", "----..#", "----..o"],
    },
    others: [
      {
        slug: "capability",
        title: "Capability Uplift Planner",
        question: "Which skills would make the biggest difference?",
        mark: ["#.#.-.#", ".......", "#.-.o.#", ".......", "-.#.#.#"],
      },
      {
        slug: "leadership-360",
        title: "Delivery Leadership 360",
        question: "Where do our delivery leaders need support?",
        mark: ["###.o..", "###.oo.", ".......", "###.##.", "###.###"],
      },
    ],
  },
  {
    id: "sustain",
    label: "Sustain",
    description: "Keep it working after we leave, and keep improving it.",
    lead: {
      slug: "knowledge-arch",
      title: "Knowledge Architect",
      question: "Where does our knowledge live, and who keeps it current?",
      mark: ["###.###", "##-.---", "---....", "---.oo.", "---.oo."],
    },
    others: [
      {
        slug: "ai-opportunity",
        title: "AI Opportunity Finder",
        question: "Where would AI help here?",
        mark: ["#......", "....o..", "..#....", "......#", "...#..."],
      },
    ],
  },
];
