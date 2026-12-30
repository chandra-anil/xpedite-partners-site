export interface XdsTool {
  slug: string;
  title: string;
  heroDescription: string;
  problemTitle: string;
  problemPoints: string[];
  howItWorks: { title: string; description: string }[];
  outputs: string[];
  audience: string[];
}

export const xdsTools: XdsTool[] = [
  {
    slug: "change-pulse",
    title: "Change Readiness Pulse",
    heroDescription:
      "Going live is not the same as being used. Eighteen structured questions show where people are ready for a change and where they are not, while there is still time to act.",
    problemTitle: "Go-live is not adoption",
    problemPoints: [
      "Readiness is judged by gut feel.",
      "Stakeholder concerns surface too late to address.",
      "Training is planned without knowing where the gaps are.",
      "When adoption fails, it gets blamed on resistance to change.",
    ],
    howItWorks: [
      { title: "Set the context", description: "We set the questions up for your type of change, its scale and how complex your organisation is." },
      { title: "Answer 18 questions", description: "They cover leadership, stakeholders, capability, communication, process and culture." },
      { title: "Read the pulse", description: "You see a score for each area, the risks behind it and what to do about them first." },
    ],
    outputs: ["Weighted readiness score", "Breakdown by area", "Risks, with severity", "Prioritised action plan", "Stakeholder engagement recommendations"],
    audience: ["change managers", "programme directors", "transformation leads", "PMO leads"],
  },
  {
    slug: "portfolio-flow",
    title: "Portfolio Flow Diagnostics",
    heroDescription:
      "Most portfolios carry more work than they can finish. This tool shows where work is queuing, how much is too much, and what to stop starting.",
    problemTitle: "Everything is priority one",
    problemPoints: [
      "There is more work in progress than capacity to finish it, and nobody measures it.",
      "Work takes longer and longer because the queues are invisible.",
      "Priorities are set by politics.",
      "Every team is fully booked, yet less gets finished.",
    ],
    howItWorks: [
      { title: "Map the portfolio", description: "We record what is in progress, team capacity, how you deliver and how you set priorities." },
      { title: "Find the queues", description: "The tool applies queueing theory, including Little's Law, to show where work piles up." },
      { title: "Set the limits", description: "You get work-in-progress limits and a way of prioritising that suit your scale." },
    ],
    outputs: ["Flow efficiency analysis", "Work-in-progress limits", "Queue health assessment", "Recommended way to prioritise", "Capacity guidance"],
    audience: ["portfolio directors", "PMO leads", "delivery managers", "programme directors"],
  },
  {
    slug: "ai-readiness",
    title: "AI Integration Readiness",
    heroDescription:
      "A pilot can succeed in an organisation that isn't ready for the next step. This tool checks six areas, from data to culture, and shows which one would hold you back.",
    problemTitle: "Pilots work, then stall",
    problemPoints: [
      "AI pilots succeed on their own and fail at scale.",
      "Nobody checks the data before the money is spent.",
      "Teams haven't learnt how to work with AI tools.",
      "Governance doesn't cover the risks AI brings.",
    ],
    howItWorks: [
      { title: "Set the context", description: "We set the tool up for your industry, size and what you want AI to do." },
      { title: "Rate six areas", description: "Data, process, governance, team literacy, integration, and change and culture." },
      { title: "See what comes first", description: "You get a readiness profile and a sequence of improvements that build on each other." },
    ],
    outputs: ["Overall readiness score", "Breakdown of the six areas", "Gap analysis", "Sequenced improvement roadmap", "Quick wins"],
    audience: ["CIOs", "digital transformation leads", "AI programme managers", "technology directors"],
  },
  {
    slug: "governance",
    title: "Governance Configurator",
    heroDescription:
      "Too much governance slows delivery. Too little lets risk through. This tool works out who should decide what, which forums you need and when something should be escalated.",
    problemTitle: "Why governance fails",
    problemPoints: [
      "Approval gates slow delivery without reducing risk.",
      "Decision rights are unclear, so everything goes to the top.",
      "Governance is inherited from the last programme.",
      "Escalation paths exist on paper but not in practice.",
    ],
    howItWorks: [
      { title: "Describe the programme", description: "Its type, scale, risk, regulation and how it is being delivered." },
      { title: "Draft the blueprint", description: "The tool proposes forums, decision rights and approval gates to suit." },
      { title: "Review it together", description: "We test the draft against real decisions you are facing, and adjust it." },
    ],
    outputs: ["Governance blueprint", "Decision rights matrix", "Forum charters", "Escalation framework", "Approval gate recommendations"],
    audience: ["programme directors", "PMO leads", "delivery managers", "portfolio directors"],
  },
  {
    slug: "demand",
    title: "Demand Management Designer",
    heroDescription:
      "Requests always outnumber the people to do them. This tool designs how work gets in, how it is sorted, and who says yes, not yet or no.",
    problemTitle: "Where strategy meets reality",
    problemPoints: [
      "Each business unit asks for work in its own way.",
      "There is more demand than capacity, and no agreed way to choose.",
      "Work isn't sized or grouped consistently, so portfolio decisions are guesses.",
      "Forums meet without a clear mandate.",
    ],
    howItWorks: [
      { title: "Set the context", description: "Your organisation, scale, delivery model and where demand hurts today." },
      { title: "Take a quick reading", description: "A short assessment of how you handle demand now." },
      { title: "Design the model", description: "Together we choose intake channels, categories, a way to prioritise, capacity rules and forums." },
      { title: "Plan the rollout", description: "You leave with an operating model and a 90-day plan to put it in place." },
    ],
    outputs: ["Operating model", "Intake design", "Way to prioritise", "Capacity allocation model", "Forum design", "90-day implementation plan"],
    audience: ["portfolio directors", "PMO leads", "delivery managers", "business relationship managers"],
  },
  {
    slug: "team-topology",
    title: "Team Topology Advisor",
    heroDescription:
      "Teams slow down when they look after too much or wait on each other too often. This tool finds where that happens and recommends better boundaries, based on Team Topologies by Skelton and Pais.",
    problemTitle: "Your org chart shapes your delivery",
    problemPoints: [
      "Teams are built around components, not the work users need.",
      "Dependencies between teams cause delays and blame.",
      "Some teams own too many things, and nobody can see it.",
      "Several teams build the same shared capability.",
    ],
    howItWorks: [
      { title: "Map the teams", description: "Who they are, what they own and what they are there to deliver." },
      { title: "Measure the load", description: "The tool compares systems, dependencies and switching across teams." },
      { title: "Redraw the boundaries", description: "You get team types, ways of working together and a staged path to get there." },
    ],
    outputs: ["Team type recommendations", "Load analysis for each team", "Dependency map", "How teams should work together", "Migration path"],
    audience: ["engineering managers", "delivery leads", "CTOs", "agile coaches"],
  },
  {
    slug: "cadence",
    title: "Delivery Cadence Designer",
    heroDescription:
      "Full calendars don't mean decisions get made. This tool designs one rhythm across teams, programme and portfolio, laid out over 12 weeks, so each meeting feeds the next.",
    problemTitle: "Meetings aren't cadence",
    problemPoints: [
      "The calendar is full, but decisions still take weeks.",
      "Team rhythm doesn't connect to the programme or portfolio.",
      "Retrospectives happen and nothing changes.",
      "Stakeholder reviews are for show.",
    ],
    howItWorks: [
      { title: "Describe today", description: "How you deliver, how many teams there are and which meetings you already run." },
      { title: "Design the rhythm", description: "We give each meeting a purpose and a decision it must produce, or drop it." },
      { title: "See 12 weeks", description: "You get a timeline that shows how the levels connect, and how to introduce it." },
    ],
    outputs: ["Cadence blueprint", "12-week timeline", "Purpose and output of each meeting", "Warnings about common failures", "Implementation guidance"],
    audience: ["scrum masters", "delivery leads", "programme managers", "agile coaches"],
  },
  {
    slug: "vendor-map",
    title: "Vendor Ecosystem Mapper",
    heroDescription:
      "Programmes with several vendors often fail in the space between contracts. This tool maps that space and shows who should own it.",
    problemTitle: "The gaps between contracts",
    problemPoints: [
      "Each vendor delivers its contract, but the joins fall through.",
      "Unclear accountability turns into finger-pointing.",
      "Risk gathers where vendors meet, and nobody tracks it.",
      "Vendors are governed one at a time, not as a group.",
    ],
    howItWorks: [
      { title: "Map the vendors", description: "Their roles, contracts and how each one delivers." },
      { title: "Map the handovers", description: "Where vendors depend on each other, and who owns each join." },
      { title: "Close the gaps", description: "You see where the risk sits and who should own each handover." },
    ],
    outputs: ["Vendor map", "Risk hotspots", "Governance gap report", "Ownership of each integration", "Recommendations for the whole group"],
    audience: ["programme directors", "vendor managers", "PMO leads", "procurement leads"],
  },
  {
    slug: "capability",
    title: "Capability Uplift Planner",
    heroDescription:
      "Not every skills gap is worth closing. This tool compares skills across delivery roles and shows where a small improvement would help delivery most.",
    problemTitle: "Training spread too thin",
    problemPoints: [
      "Assessments produce a long list of gaps with no order.",
      "The budget is shared equally across all of them.",
      "Skills aren't linked to what delivery needs.",
      "The gaps that matter are hidden among the routine ones.",
    ],
    howItWorks: [
      { title: "Choose the roles", description: "The delivery roles that matter in your organisation, such as product owners, project managers and engineers." },
      { title: "Rate the skills", description: "We rate current levels against the skills each role needs." },
      { title: "Plan the uplift", description: "You get the gaps in order of effect on delivery, with a plan for each role." },
    ],
    outputs: ["Skills heat map", "Gaps ranked by leverage", "Uplift plan for each role", "Development recommendations", "Where to spend first"],
    audience: ["delivery leads", "HR and learning partners", "engineering managers", "agile coaches"],
  },
  {
    slug: "leadership-360",
    title: "Delivery Leadership 360",
    heroDescription:
      "Leading delivery takes particular skills. This self-assessment covers 12 of them, across systems thinking, stakeholders, execution and culture, and ends with specific things to practise.",
    problemTitle: "Generic advice doesn't help delivery leaders",
    problemPoints: [
      "Most 360 tools measure general leadership traits.",
      "Delivery leaders need systems thinking and stakeholder skills, not only better communication.",
      "Development plans are too vague to act on.",
      "Few leaders have seen a clear picture of what good looks like.",
    ],
    howItWorks: [
      { title: "Set the context", description: "Your role, experience and the kind of delivery you lead." },
      { title: "Assess yourself", description: "You rate 12 competencies against behaviours you could observe." },
      { title: "Read the profile", description: "You see strengths, blind spots and a few specific actions to take next." },
    ],
    outputs: ["Competency profile", "Score for each domain", "Strengths and blind spots", "Development priorities", "Action plan"],
    audience: ["delivery leads", "programme managers", "engineering managers", "people moving into leadership"],
  },
  {
    slug: "metrics",
    title: "Delivery Metrics Selector",
    heroDescription:
      "A crowded dashboard hides the answer. This tool picks five to seven measures that suit how you deliver and what you want to improve, and explains how each one can mislead you.",
    problemTitle: "Measuring everything tells you nothing",
    problemPoints: [
      "Teams track plenty and still can't say whether things are getting better.",
      "Measures come from a framework, not from a question.",
      "The flattering numbers crowd out the useful ones.",
      "What gets measured isn't what is being improved.",
    ],
    howItWorks: [
      { title: "Describe the goal", description: "How you deliver, what you measure now and what you want to improve." },
      { title: "Choose the measures", description: "You get a short set, with the reason for each one." },
      { title: "Put them to work", description: "Each measure comes with a definition, how to collect it, a benchmark and how often to review it." },
    ],
    outputs: ["Short set of measures", "Definitions and how to collect them", "Industry benchmarks", "How each measure gets gamed", "Review rhythm"],
    audience: ["delivery leads", "PMO analysts", "agile coaches", "engineering managers"],
  },
  {
    slug: "knowledge-arch",
    title: "Knowledge Architect",
    heroDescription:
      "Teams rarely need another place to store documents. This tool maps where knowledge lives today, finds what is stale or only in someone's head, and designs a simpler structure.",
    problemTitle: "Scattered, duplicated and out of date",
    problemPoints: [
      "Knowledge is spread across wikis, drives, chat, email and people's heads.",
      "New starters take weeks to find their feet.",
      "Teams rewrite documents because they can't find the original.",
      "When someone leaves, what they knew leaves too.",
    ],
    howItWorks: [
      { title: "Map where it lives", description: "Tools, shared folders and the people everyone asks." },
      { title: "Find the weak spots", description: "The tool looks for overlaps, gaps, stale content and knowledge only one person holds." },
      { title: "Design the structure", description: "You get a blueprint with owners, and an order for moving things across." },
    ],
    outputs: ["Map of where knowledge lives", "Fragmentation analysis", "Information architecture blueprint", "Ownership and governance model", "Migration priorities"],
    audience: ["delivery leads", "knowledge managers", "PMO leads", "engineering managers"],
  },
  {
    slug: "ai-opportunity",
    title: "AI Opportunity Finder",
    heroDescription:
      "Start with the problem, not the product. A guided interview matches your operational pain points and data to AI use cases, then ranks them by value and how hard they would be.",
    problemTitle: "Everyone wants AI, nobody knows where to start",
    problemPoints: [
      "Ideas come from vendor pitches.",
      "Pilots are chosen because they are new, not because they are useful.",
      "Nobody checks whether the organisation could support the idea.",
      "There is pressure to act, but no agreed first step.",
    ],
    howItWorks: [
      { title: "Describe your operations", description: "Pain points, bottlenecks, data and priorities." },
      { title: "Match the use cases", description: "The tool compares your situation with a library of use cases and scores each one." },
      { title: "Choose a pilot", description: "You get a ranked list, and a plan for the first pilot with success criteria." },
    ],
    outputs: ["Ranked opportunity map", "Feasibility scores", "Pilot plans", "Implementation timelines", "Quick wins"],
    audience: ["CIOs", "digital transformation leads", "innovation managers", "business unit leaders"],
  },
];

export function getToolBySlug(slug: string): XdsTool | undefined {
  return xdsTools.find((t) => t.slug === slug);
}
