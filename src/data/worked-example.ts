/**
 * One made-up programme, used by every drawing in the tools section.
 * It is illustrative: no client, real or implied. Keep the numbers consistent across tools,
 * and only show things the tool really produces (see `outputs` in xds-tools.ts).
 */
export const programme = {
  summary:
    "an electricity network replacing its asset management platform, with five teams and four vendors",
};

/**
 * Portfolio Flow. Average time = work in progress / finished per month (Little's Law):
 * 21 / 3 = 7 months now, 12 / 3 = 4 months at the recommended limits.
 */
export const flow = {
  stages: [
    { name: "Approval", count: 3, limit: 3 },
    { name: "Build", count: 5, limit: 5 },
    { name: "Testing", count: 13, limit: 4 },
  ],
  finishedPerMonth: 3,
};

/** Governance. Level 0 = team, 1 = programme board, 2 = executive sponsor. */
export const decisionLevels = ["Team", "Programme board", "Executive sponsor"];
export const decisions = [
  { name: "Sprint scope", now: 0, should: 0 },
  { name: "Design changes", now: 2, should: 0 },
  { name: "Data cut-over", now: 1, should: 1 },
  { name: "Release timing", now: 2, should: 1 },
  { name: "Vendor variations", now: 2, should: 1 },
  { name: "Moving budget", now: 2, should: 1 },
  { name: "Safety commitments", now: 2, should: 2 },
  { name: "Benefit targets", now: 2, should: 2 },
];

/** Vendor Mapper. The four vendors sit in a ring; each neighbouring pair shares one handover. */
export const vendors = {
  topLeft: "Platform vendor",
  topRight: "Systems integrator",
  bottomLeft: "Data migration firm",
  bottomRight: "Field app vendor",
};
export const handovers = {
  top: { name: "Configuration", owner: "Integrator" },
  left: { name: "Asset data cut-over", owner: null },
  right: { name: "Job interfaces", owner: "Integrator" },
  bottom: { name: "Offline job records", owner: null },
};

/** Path to Value. Blocks are `matters` wide and `gap` tall; gap is always 5 minus today's level. */
export const priorities = [
  { name: "Economic flow and lead time", matters: 5, level: 1, plan: [3, 4, 4] },
  { name: "Dependency management", matters: 4, level: 1, plan: [2, 3, 4] },
  { name: "Governance and decision rights", matters: 4, level: 2, plan: [3, 3, 4] },
  { name: "Adoption and value realisation", matters: 3, level: 2, plan: [2, 3, 4] },
  { name: "Team design and ownership", matters: 3, level: 3, plan: [3, 4, 4] },
  { name: "Delivery rhythm and cadence", matters: 2, level: 4, plan: [4, 4, 4] },
];
export const context = [
  { name: "Delivery model", answer: "Hybrid" },
  { name: "Scale", answer: "Five teams, four vendors" },
  { name: "Sector", answer: "Utilities" },
  { name: "Uncertainty", answer: "Medium" },
  { name: "Regulation", answer: "Heavy" },
  { name: "What matters most", answer: "Getting value sooner" },
];

/** Change Readiness Pulse. Three answers per dimension, each from 1 to 5. */
export const readiness = [
  { name: "Leadership", answers: [4, 5, 4] },
  { name: "Stakeholders", answers: [4, 3, 4] },
  { name: "Capability", answers: [1, 1, 2] },
  { name: "Communication", answers: [3, 4, 3] },
  { name: "Process", answers: [3, 3, 4] },
  { name: "Culture", answers: [4, 3, 3] },
];

/** AI Integration Readiness. Levels out of 5; `needed` is what running past a pilot takes. */
export const aiReadiness = {
  needed: 3,
  dimensions: [
    { name: "Data", level: 1 },
    { name: "Process", level: 4 },
    { name: "Governance", level: 3 },
    { name: "Team literacy", level: 3 },
    { name: "Integration", level: 3 },
    { name: "Change and culture", level: 4 },
  ],
};

/**
 * Demand. One quarter of requests. `now` is three finished a month for three months, which only
 * becomes free once the work in progress is back inside the Portfolio Flow limits.
 */
export const demand = {
  channels: [
    { name: "Service desk", count: 8 },
    { name: "Field supervisors", count: 7 },
    { name: "Direct to a manager", count: 5 },
    { name: "Project board", count: 4 },
  ],
  now: 9,
  next: 6,
  no: 9,
};

/** Team Topology. `load` is the number of systems a team looks after; four is comfortable. */
export const comfortableLoad = 4;
export const streamTeams = [
  { name: "Works management", load: 3 },
  { name: "Field work", load: 4 },
  { name: "Reporting", load: 2 },
];
export const specialistTeam = { name: "Asset data", load: 3 };
export const platformTeam = { name: "Integration", load: 8 };

/** Cadence. Weeks, 1 to 12, in which each event happens. */
export const cadence = [
  { tier: "Team", event: "Planning", weeks: [1, 3, 5, 7, 9, 11] },
  { tier: "Team", event: "Review", weeks: [2, 4, 6, 8, 10, 12] },
  { tier: "Programme", event: "Vendor check-in", weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
  { tier: "Programme", event: "Release decision", weeks: [4, 8, 12] },
  { tier: "Portfolio", event: "Priorities review", weeks: [10], was: 12 },
];

/** Capability. Skill levels out of 4 by role; `best` is the uplift with the most leverage. */
export const skills = ["Planning", "Risk", "Testing", "Vendors", "Data"];
export const roles = [
  { name: "Product owners", levels: [3, 2, 2, 2, 3] },
  { name: "Project managers", levels: [4, 4, 2, 3, 2] },
  { name: "Engineers", levels: [3, 2, 1, 2, 3] },
  { name: "Architects", levels: [3, 3, 3, 3, 4] },
  { name: "Team leads", levels: [3, 3, 2, 2, 2] },
];
export const best = { role: "Engineers", skill: "Testing" };

/** Leadership 360. Three competencies in each domain, levels out of 5. */
export const leadership = [
  { name: "Systems thinking", levels: [4, 3, 4] },
  { name: "Stakeholder navigation", levels: [2, 1, 2] },
  { name: "Execution discipline", levels: [5, 4, 5] },
  { name: "People and culture", levels: [3, 4, 4] },
];

/** Metrics. The size of today's dashboard, and the five measures to use: four kept and one new. */
export const dashboardCount = 24;
export const metrics = [
  { name: "Lead time", watch: "Starting the clock late to look faster", tracked: true },
  { name: "Work in progress", watch: "Splitting jobs to hide the queue", tracked: true },
  { name: "Release frequency", watch: "Releasing changes nobody asked for", tracked: true },
  { name: "Faults found after release", watch: "Relabelling faults as requests", tracked: true },
  { name: "Time waiting for testing", watch: "Handing over work that isn't ready", tracked: false },
];

/** Knowledge. Documents by where they live; the last place is people's heads. */
export const knowledge = {
  drive: { name: "Shared drive", current: 7, stale: 9 },
  wiki: { name: "Wiki", current: 8, stale: 2 },
  email: { name: "Email", current: 2, stale: 4 },
  heads: { name: "Two people's heads", current: 3, stale: 0 },
};

/** AI Opportunity Finder. Value and ease out of 5. */
export const opportunities = [
  { name: "Predicting failures", value: 5, ease: 1 },
  { name: "Reading old asset records", value: 4, ease: 4, first: true },
  { name: "Scheduling crews", value: 3, ease: 2 },
  { name: "Sorting fault reports", value: 2, ease: 5 },
  { name: "Drafting job notes", value: 1, ease: 3 },
];
