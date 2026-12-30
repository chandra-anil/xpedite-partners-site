import type { ComponentType } from "react";
import AiReadinessDrawing from "./AiReadinessDrawing";
import CadenceDrawing from "./CadenceDrawing";
import DemandDrawing from "./DemandDrawing";
import FlowDrawing from "./FlowDrawing";
import GovernanceDrawing from "./GovernanceDrawing";
import KnowledgeDrawing from "./KnowledgeDrawing";
import LeadershipDrawing from "./LeadershipDrawing";
import MetricsDrawing from "./MetricsDrawing";
import OpportunityDrawing from "./OpportunityDrawing";
import PlanDrawing from "./PlanDrawing";
import PriorityDrawing from "./PriorityDrawing";
import PulseDrawing from "./PulseDrawing";
import SkillsDrawing from "./SkillsDrawing";
import TeamDrawing from "./TeamDrawing";
import VendorDrawing from "./VendorDrawing";

/** Each tool's drawing and the one thing it found in the worked example. */
export const drawings: Record<string, { Drawing: ComponentType; finding: string }> = {
  "portfolio-flow": {
    Drawing: FlowDrawing,
    finding: "Thirteen jobs are sitting in testing. Starting more work won't get anything live sooner.",
  },
  governance: {
    Drawing: GovernanceDrawing,
    finding: "Six of eight decisions go to the executive sponsor. Only two need to.",
  },
  "vendor-map": {
    Drawing: VendorDrawing,
    finding: "Two of the four handovers between vendors belong to nobody.",
  },
  "path-to-value": {
    Drawing: PriorityDrawing,
    finding: "Getting work through testing comes first. A new meeting rhythm can wait.",
  },
  "path-to-value-plan": {
    Drawing: PlanDrawing,
    finding: "The first stage goes on lead time. Dependencies and decision rights move with it.",
  },
  "change-pulse": {
    Drawing: PulseDrawing,
    finding: "Leaders are ready. The field crews who will use it every day haven't been trained.",
  },
  "ai-readiness": {
    Drawing: AiReadinessDrawing,
    finding: "The people and processes could go past a pilot. The asset data couldn't.",
  },
  demand: {
    Drawing: DemandDrawing,
    finding: "Once the testing queue clears, there is room for nine of these twenty-four requests this quarter.",
  },
  "team-topology": {
    Drawing: TeamDrawing,
    finding: "Integration looks after eight systems, twice what is comfortable for one team.",
  },
  cadence: {
    Drawing: CadenceDrawing,
    finding: "Priorities were reviewed the week after teams had planned. Moving the review to week 10 makes it count.",
  },
  capability: {
    Drawing: SkillsDrawing,
    finding: "Teach engineers to automate testing first. That is where the work is queued.",
  },
  "leadership-360": {
    Drawing: LeadershipDrawing,
    finding: "This leader runs delivery well. Working with stakeholders is the place to grow.",
  },
  metrics: {
    Drawing: MetricsDrawing,
    finding: "Twenty-four measures, and none of them shows how long work waits for testing.",
  },
  "knowledge-arch": {
    Drawing: KnowledgeDrawing,
    finding: "The cut-over rules aren't written down. Two people know them.",
  },
  "ai-opportunity": {
    Drawing: OpportunityDrawing,
    finding: "Start with reading old asset records. Predicting failures is worth more, but the data isn't ready.",
  },
};

export function ToolFigure({ slug, animate = false }: { slug: string; animate?: boolean }) {
  const entry = drawings[slug];
  if (!entry) return null;
  const { Drawing, finding } = entry;
  return (
    <figure className={animate ? "tool-animate" : undefined}>
      <Drawing />
      <figcaption className="mt-8 flex gap-3">
        <span className="mt-1.5 h-3 w-3 flex-shrink-0 bg-orange" aria-hidden="true" />
        <span>
          <span className="block max-w-prose text-lg font-semibold leading-snug">{finding}</span>
          <span className="mt-1 block text-sm text-quiet">Illustrative example</span>
        </span>
      </figcaption>
    </figure>
  );
}
