import { opportunities } from "@/data/worked-example";

const at = (score: number) => `${((score - 0.5) / 5) * 100}%`;

export default function OpportunityDrawing() {
  return (
    <div className="font-display">
      <p className="mb-2 text-sm text-quiet">Worth more</p>
      <ul className="relative h-80 border-b-2 border-l-2 border-ink sm:h-[26rem]">
        {opportunities.map((o) => {
          const right = o.ease > 3;
          return (
            <li
              key={o.name}
              className={`absolute flex -translate-y-1/2 items-center gap-2 ${right ? "flex-row-reverse text-right" : ""}`}
              style={{ bottom: at(o.value), transform: "translateY(50%)", ...(right ? { right: at(6 - o.ease) } : { left: at(o.ease) }) }}
            >
              <span aria-hidden="true" className={`h-7 w-7 flex-shrink-0 sm:h-10 sm:w-10 ${o.first ? "bg-orange" : "bg-ink"}`} />
              <span className={`max-w-28 text-sm leading-tight sm:max-w-40 sm:text-base ${o.first ? "font-semibold" : ""}`}>
                {o.name}
                <span className="sr-only">
                  : value {o.value} of 5, ease {o.ease} of 5
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-right text-sm text-quiet">Easier to do here</p>
    </div>
  );
}
