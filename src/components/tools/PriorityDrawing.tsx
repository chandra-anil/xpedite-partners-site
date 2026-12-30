import { priorities } from "@/data/worked-example";
import Squares from "./Squares";

/** Each block's area is its priority: how much it matters times how much room there is to improve. */
export default function PriorityDrawing() {
  return (
    <div className="font-display">
      <ol className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
        {priorities.map((p, i) => {
          const gap = 5 - p.level;
          return (
            <li key={p.name} className="flex flex-col justify-end">
              <div className="grid w-fit gap-1" style={{ gridTemplateColumns: `repeat(${p.matters}, auto)` }}>
                <Squares count={p.matters * gap} className={i === 0 ? "bg-orange" : "bg-ink"} size="h-5 w-5 sm:h-7 sm:w-7" />
              </div>
              <p className="mt-3 min-h-10 text-sm font-semibold leading-tight">{p.name}</p>
              <p className="text-sm text-quiet">
                {p.matters} × {gap} = {p.matters * gap}
              </p>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 max-w-prose text-sm leading-relaxed text-quiet">
        Wider means it matters more here. Taller means there is more room to improve.
      </p>
    </div>
  );
}
