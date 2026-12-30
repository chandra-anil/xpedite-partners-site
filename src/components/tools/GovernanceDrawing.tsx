import { decisionLevels, decisions } from "@/data/worked-example";

const steps = ["pt-10", "pt-5", "pt-0"];
const centre = (level: number) => `${((level + 0.5) / 3) * 100}%`;

export default function GovernanceDrawing() {
  return (
    <div className="font-display">
      <div className="grid grid-cols-[6.25rem_1fr] sm:grid-cols-[11rem_1fr]">
        <span />
        <div className="grid grid-cols-3" aria-hidden="true">
          {decisionLevels.map((level, i) => (
            <div key={level} className={`flex flex-col ${steps[i]}`}>
              <div className="flex-1 border-l border-t-2 border-l-stone border-t-ink px-1.5 pb-3 pt-2 text-[0.6875rem] font-semibold leading-tight sm:px-2 sm:text-sm">
                {level}
              </div>
            </div>
          ))}
        </div>
      </div>
      <ul>
        {decisions.map((d, i) => {
          const moves = d.now !== d.should;
          return (
            <li
              key={d.name}
              className="grid grid-cols-[6.25rem_1fr] items-center border-t border-stone sm:grid-cols-[11rem_1fr]"
            >
              <span className={`pr-2 text-sm sm:text-base ${moves ? "font-semibold" : "text-quiet"}`}>
                {d.name}
                <span className="sr-only">
                  {moves
                    ? `: decided by the ${decisionLevels[d.now].toLowerCase()} now, should be the ${decisionLevels[d.should].toLowerCase()}`
                    : `: stays with the ${decisionLevels[d.now].toLowerCase()}`}
                </span>
              </span>
              <span className="relative block h-11" aria-hidden="true">
                {[0, 1, 2].map((n) => (
                  <span key={n} className="absolute inset-y-0 border-l border-stone" style={{ left: `${(n / 3) * 100}%` }} />
                ))}
                {moves && (
                  <>
                    <span
                      className="tool-slide absolute top-1/2 h-1 -translate-y-1/2 bg-orange"
                      style={{
                        left: centre(d.should),
                        width: `${((d.now - d.should) / 3) * 100}%`,
                        animationDelay: `${i * 80}ms`,
                      }}
                    />
                    <span
                      className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 border-2 border-ink bg-white"
                      style={{ left: centre(d.now) }}
                    />
                  </>
                )}
                <span
                  className={`absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 ${moves ? "bg-orange" : "bg-ink"}`}
                  style={{ left: centre(d.should) }}
                />
              </span>
            </li>
          );
        })}
      </ul>
      <p className="flex flex-wrap gap-x-6 gap-y-2 border-t border-stone pt-4 text-sm text-quiet" aria-hidden="true">
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 border-2 border-ink" /> Decided here now
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 bg-orange" /> Should be decided here
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 bg-ink" /> Already right
        </span>
      </p>
    </div>
  );
}
