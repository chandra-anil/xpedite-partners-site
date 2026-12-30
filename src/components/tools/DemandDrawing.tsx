import { demand } from "@/data/worked-example";
import Squares from "./Squares";

const total = demand.channels.reduce((n, c) => n + c.count, 0);
const answers = [
  { name: "Do now", count: demand.now, colour: "bg-ink" },
  { name: "Next quarter", count: demand.next, colour: "bg-orange" },
  { name: "Say no", count: demand.no, colour: "bg-orange" },
];

export default function DemandDrawing() {
  return (
    <div className="font-display">
      <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
        {demand.channels.map((c) => (
          <li key={c.name} className="flex flex-col justify-end">
            <span className="flex max-w-28 flex-wrap gap-1">
              <Squares count={c.count} size="h-5 w-5" />
            </span>
            <span className="mt-2 text-sm font-semibold leading-tight">{c.name}</span>
            <span className="text-sm text-quiet">{c.count} requests</span>
          </li>
        ))}
      </ul>
      <p className="my-8 bg-ink px-4 py-5 text-lg font-semibold text-white">
        One way in: {total} requests, sorted together
      </p>
      <ul className="grid grid-cols-3 gap-x-6">
        {answers.map((a) => (
          <li key={a.name}>
            <span className="text-sm font-semibold sm:text-base">{a.name}</span>
            <span className="block text-sm text-quiet">{a.count} requests</span>
            <span className="mt-3 grid w-fit grid-cols-3 gap-1">
              <Squares count={a.count} className={a.colour} size="h-6 w-6 sm:h-9 sm:w-9" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
