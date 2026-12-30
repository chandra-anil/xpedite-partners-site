import { knowledge } from "@/data/worked-example";
import Squares from "./Squares";

type Place = { name: string; current: number; stale: number };

function Store({ place, className = "", unwritten = false }: { place: Place; className?: string; unwritten?: boolean }) {
  return (
    <div className={`border-2 border-ink p-3 sm:p-4 ${className}`}>
      <p className="text-sm font-semibold leading-tight sm:text-base">{place.name}</p>
      <p className="text-sm leading-tight text-quiet">
        {unwritten ? `${place.current} not written down` : `${place.current} current, ${place.stale} out of date`}
      </p>
      <span className="mt-3 flex flex-wrap gap-1.5">
        <Squares count={place.current} className={unwritten ? "bg-orange" : "bg-ink"} size="h-6 w-5 sm:h-9 sm:w-7" />
        <Squares count={place.stale} className="bg-stone" size="h-6 w-5 sm:h-9 sm:w-7" />
      </span>
    </div>
  );
}

export default function KnowledgeDrawing() {
  return (
    <div className="font-display">
      <div className="grid grid-cols-[3fr_2fr] gap-2">
        <Store place={knowledge.drive} className="row-span-2" />
        <Store place={knowledge.wiki} />
        <Store place={knowledge.email} />
        <Store place={knowledge.heads} className="col-span-2 border-dashed" unwritten />
      </div>
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-quiet" aria-hidden="true">
        <span className="flex items-center gap-2">
          <span className="h-4 w-3 bg-ink" /> Current
        </span>
        <span className="flex items-center gap-2">
          <span className="h-4 w-3 bg-stone" /> Out of date
        </span>
        <span className="flex items-center gap-2">
          <span className="h-4 w-3 bg-orange" /> Not written down
        </span>
      </p>
    </div>
  );
}
