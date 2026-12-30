import { cadence } from "@/data/worked-example";

const weeks = Array.from({ length: 12 }, (_, i) => i + 1);

export default function CadenceDrawing() {
  return (
    <div className="font-display">
      <div className="grid sm:grid-cols-[9rem_1fr]">
        <span className="hidden text-sm text-quiet sm:block">Week</span>
        <span className="grid grid-cols-12 pb-2 text-center text-xs text-quiet sm:text-sm" aria-hidden="true">
          {weeks.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </span>
      </div>
      <ul>
        {cadence.map((row, r) => {
          const newTier = r === 0 || cadence[r - 1].tier !== row.tier;
          return (
            <li
              key={row.event}
              className={`grid gap-y-2 py-3 sm:grid-cols-[9rem_1fr] sm:items-center ${
                newTier ? "border-t-2 border-ink" : "border-t border-stone"
              }`}
            >
              <span className="text-sm leading-tight">
                <span className="font-semibold">{row.event}</span>
                <span className="text-quiet sm:block"> {row.tier}</span>
                <span className="sr-only">
                  : week {row.weeks.join(", ")}
                  {row.was ? `, moved from week ${row.was}` : ""}
                </span>
              </span>
              <span className="grid grid-cols-12" aria-hidden="true">
                {weeks.map((w) => (
                  <span key={w} className="px-0.5">
                    <span
                      className={`mx-auto block aspect-square w-full max-w-7 ${
                        row.weeks.includes(w)
                          ? `tool-block ${row.was ? "bg-orange" : "bg-ink"}`
                          : row.was === w
                            ? "border-2 border-ink"
                            : ""
                      }`}
                      style={{ animationDelay: `${w * 50}ms` }}
                    />
                  </span>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="border-t-2 border-ink pt-4 text-sm text-quiet">
        The outlined square is where the priorities review used to be.
      </p>
    </div>
  );
}
