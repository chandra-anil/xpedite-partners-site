import { flow } from "@/data/worked-example";

const inProgress = flow.stages.reduce((n, s) => n + s.count, 0);
const atLimits = flow.stages.reduce((n, s) => n + s.limit, 0);

export default function FlowDrawing() {
  return (
    <div>
      <div className="grid grid-cols-4 items-end gap-x-4 sm:gap-x-8">
        {flow.stages.map((stage) => (
          <div key={stage.name} className="grid grid-cols-2 gap-1 sm:gap-1.5 [direction:rtl]" aria-hidden="true">
            {Array.from({ length: stage.count }, (_, i) => stage.count - 1 - i).map((n) => (
              <span
                key={n}
                className={`tool-block aspect-square ${n < stage.limit ? "bg-ink" : "bg-orange"} ${
                  n === stage.count - 1 && stage.count % 2 ? "col-start-2" : ""
                }`}
                style={{ animationDelay: `${n * 45}ms` }}
              />
            ))}
          </div>
        ))}
        <div className="grid grid-cols-2 gap-1 sm:gap-1.5" aria-hidden="true">
          {Array.from({ length: flow.finishedPerMonth }, (_, n) => (
            <span
              key={n}
              className={`aspect-square border-2 border-ink ${n === 0 ? "col-start-1" : ""} ${n === 1 ? "col-start-1" : ""}`}
            />
          ))}
        </div>
      </div>
      <dl className="mt-3 grid grid-cols-4 gap-x-4 border-t-2 border-ink pt-3 font-display sm:gap-x-8">
        {flow.stages.map((stage) => (
          <div key={stage.name}>
            <dt className="text-sm font-semibold sm:text-base">{stage.name}</dt>
            <dd className="text-sm text-quiet">
              {stage.count} now
              <br />
              limit {stage.limit}
            </dd>
          </div>
        ))}
        <div>
          <dt className="text-sm font-semibold sm:text-base">Live</dt>
          <dd className="text-sm text-quiet">{flow.finishedPerMonth} a month</dd>
        </div>
      </dl>
      <p className="mt-6 max-w-prose text-sm leading-relaxed text-quiet">
        With {inProgress} jobs in progress and {flow.finishedPerMonth} finished a month, each takes about{" "}
        {inProgress / flow.finishedPerMonth} months. Held to the limits, {atLimits} in progress would take about{" "}
        {atLimits / flow.finishedPerMonth}.
      </p>
    </div>
  );
}
