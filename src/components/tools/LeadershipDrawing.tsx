import { leadership } from "@/data/worked-example";
import Squares from "./Squares";

const lowest = Math.min(...leadership.map((d) => d.levels.reduce((a, b) => a + b)));

/** Four domains around a centre; each competency grows outwards. */
export default function LeadershipDrawing() {
  return (
    <ul className="grid grid-cols-2 font-display">
      {leadership.map((d, i) => {
        const left = i % 2 === 0;
        const top = i < 2;
        const total = d.levels.reduce((a, b) => a + b);
        const label = (
          <div className={top ? "mb-4" : "mt-4"}>
            <p className="text-sm font-semibold leading-tight sm:text-lg">{d.name}</p>
            <p className="text-sm text-quiet">{total} of 15</p>
          </div>
        );
        return (
          <li
            key={d.name}
            className={`flex flex-col border-ink ${top ? "justify-end border-b pb-3" : "border-t pt-3"} ${
              left ? "items-end border-r pr-3 text-right" : "border-l pl-3"
            }`}
          >
            {top && label}
            <div className="grid gap-1">
              {d.levels.map((level, n) => (
                <span key={n} className={`flex gap-1 ${left ? "flex-row-reverse" : ""}`}>
                  <Squares count={level} className={total === lowest ? "bg-orange" : "bg-ink"} size="h-6 w-6 sm:h-11 sm:w-11" />
                </span>
              ))}
            </div>
            {!top && label}
          </li>
        );
      })}
    </ul>
  );
}
