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
