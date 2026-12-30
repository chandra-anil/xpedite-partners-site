import { priorities } from "@/data/worked-example";

const columns = ["Now", "First", "Next", "Later"];

function Level({ level, before, first }: { level: number; before: number; first: boolean }) {
  return (
    <span className="flex flex-col-reverse gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((n) => (
        <span
          key={n}
          className={`h-2.5 w-7 sm:w-14 ${n >= level ? "bg-stone/50" : first && n >= before ? "bg-orange" : "bg-ink"}`}
        />
      ))}
    </span>
  );
}

export default function PlanDrawing() {
  return (
    <table className="w-full border-collapse font-display text-sm">
      <thead>
        <tr className="border-b-2 border-ink text-left">
          <th className="pb-2 font-normal">
            <span className="sr-only">Element</span>
          </th>
          {columns.map((c) => (
            <th key={c} className="w-10 pb-2 text-xs font-semibold sm:w-20 sm:text-sm">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {priorities.map((p, row) => {
          const levels = [p.level, ...p.plan];
          return (
            <tr key={p.name} className="border-b border-stone">
              <th scope="row" className="py-3 pr-3 text-left font-semibold leading-tight sm:text-base">
                {p.name}
              </th>
              {levels.map((level, i) => (
                <td key={columns[i]} className="py-3 pr-1">
                  <Level level={level} before={i ? levels[i - 1] : level} first={row === 0 && i === 1} />
                  <span className="sr-only">level {level} of 5</span>
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
