import { readiness } from "@/data/worked-example";
import Squares from "./Squares";

const lowest = Math.min(...readiness.map((d) => d.answers.reduce((a, b) => a + b)));

export default function PulseDrawing() {
  return (
    <ul className="grid grid-cols-3 gap-x-4 gap-y-10 font-display sm:grid-cols-6">
      {readiness.map((d) => {
        const total = d.answers.reduce((a, b) => a + b);
        return (
          <li key={d.name}>
            <div className="flex h-44 items-end gap-1 border-b-2 border-ink pb-1 sm:h-52">
              {d.answers.map((answer, i) => (
                <div key={i} className="flex flex-1 flex-col-reverse gap-1">
                  <Squares count={answer} className={total === lowest ? "bg-orange" : "bg-ink"} size="aspect-square w-full" />
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs font-semibold">{d.name}</p>
            <p className="text-sm text-quiet">{total} of 15</p>
          </li>
        );
      })}
    </ul>
  );
}
