import type { ComponentType } from "react";
import FlowDrawing from "./FlowDrawing";
import GovernanceDrawing from "./GovernanceDrawing";
import VendorDrawing from "./VendorDrawing";

/** Each tool's drawing and the one thing it found in the worked example. */
export const drawings: Record<string, { Drawing: ComponentType; finding: string }> = {
  "portfolio-flow": {
    Drawing: FlowDrawing,
    finding: "Thirteen jobs are queued for testing. Starting more work won't get anything live sooner.",
  },
  governance: {
    Drawing: GovernanceDrawing,
    finding: "Six of eight decisions go to the executive sponsor. Only two need to.",
  },
  "vendor-map": {
    Drawing: VendorDrawing,
    finding: "Every vendor is meeting its contract, and two handovers belong to nobody.",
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
