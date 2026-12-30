import { dashboardCount, metrics } from "@/data/worked-example";
import Squares from "./Squares";

const kept = metrics.filter((m) => m.tracked).length;

export default function MetricsDrawing() {
  return (
    <div className="grid gap-x-12 gap-y-10 font-display sm:grid-cols-[2fr_3fr]">
      <div>
        <p className="text-sm font-semibold sm:text-base">On the dashboard now</p>
        <p className="text-sm text-quiet">
          {dashboardCount} measures, {kept} worth keeping
        </p>
        <div className="mt-4 grid w-fit grid-cols-8 gap-1.5 sm:grid-cols-4">
          <Squares count={kept} size="h-7 w-7 sm:h-9 sm:w-9" />
          <Squares count={dashboardCount - kept} className="bg-stone" size="h-7 w-7 sm:h-9 sm:w-9" />
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold sm:text-base">What to watch instead</p>
        <p className="text-sm text-quiet">And how each one gets gamed</p>
        <ul className="mt-4">
          {metrics.map((m) => (
            <li key={m.name} className="grid grid-cols-[2rem_1fr] border-t border-stone py-3">
              <span aria-hidden="true" className={`mt-1 h-4 w-4 ${m.tracked ? "bg-ink" : "bg-orange"}`} />
              <span>
                <span className="block font-semibold leading-tight">
                  {m.name}
                  {!m.tracked && <span className="font-normal"> (new)</span>}
                </span>
                <span className="text-sm text-quiet">{m.watch}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
