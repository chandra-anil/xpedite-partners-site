import { comfortableLoad, platformTeam, specialistTeam, streamTeams } from "@/data/worked-example";
import Squares from "./Squares";

function Team({ name, load, className = "" }: { name: string; load: number; className?: string }) {
  const over = Math.max(0, load - comfortableLoad);
  return (
    <div className={`border-2 border-ink p-3 sm:p-4 ${className}`}>
      <p className="text-sm font-semibold leading-tight sm:text-base">{name}</p>
      <p className="text-sm text-quiet">{load} systems</p>
      <span className="mt-3 flex flex-wrap gap-1">
        <Squares count={load - over} size="h-5 w-5 sm:h-7 sm:w-7" />
        <Squares count={over} className="bg-orange" size="h-5 w-5 sm:h-7 sm:w-7" />
      </span>
    </div>
  );
}

export default function TeamDrawing() {
  return (
    <div className="font-display">
      <div className="grid grid-cols-[3fr_2fr] gap-2">
        <div className="grid gap-2">
          {streamTeams.map((t) => (
            <Team key={t.name} {...t} />
          ))}
        </div>
        <Team {...specialistTeam} />
        <Team {...platformTeam} className="col-span-2" />
      </div>
      <p className="mt-6 max-w-prose text-sm leading-relaxed text-quiet">
        The teams on the left deliver to users. The other two support them. About {comfortableLoad} systems is
        comfortable for one team here.
      </p>
    </div>
  );
}
