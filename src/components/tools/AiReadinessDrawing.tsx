import { aiReadiness } from "@/data/worked-example";

export default function AiReadinessDrawing() {
  const { needed, dimensions } = aiReadiness;
  return (
    <div className="font-display">
      <p className="grid grid-cols-[6.5rem_1fr] text-sm text-quiet sm:grid-cols-[11rem_1fr]">
        <span />
        <span className="pb-3" style={{ paddingLeft: `${(needed / 5) * 100}%` }}>
          <span className="block border-l-2 border-ink pl-2 leading-tight">Enough to go past a pilot
            <span className="sr-only">: level {needed} of 5</span>
          </span>
        </span>
      </p>
      <ul>
        {dimensions.map((d) => {
          const short = d.level < needed;
          return (
            <li key={d.name} className="grid grid-cols-[6.5rem_1fr] items-center sm:grid-cols-[11rem_1fr]">
              <span className={`pr-2 text-sm leading-tight sm:text-base ${short ? "font-semibold" : ""}`}>
                {d.name}
                <span className="sr-only">: level {d.level} of 5</span>
              </span>
              <span className="relative grid grid-cols-5 py-1" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((n) => (
                  <span key={n} className="px-0.5">
                    <span
                      className={`tool-block block h-9 sm:h-12 ${
                        n < d.level ? "bg-ink" : short && n < needed ? "bg-orange" : "bg-stone/40"
                      }`}
                      style={{ animationDelay: `${n * 60}ms` }}
                    />
                  </span>
                ))}
                <span className="absolute inset-y-0 -ml-px border-l-2 border-ink" style={{ left: `${(needed / 5) * 100}%` }} />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
