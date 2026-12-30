import { handovers, vendors } from "@/data/worked-example";

type Handover = { name: string; owner: string | null };

function Vendor({ name }: { name: string }) {
  return (
    <div className="flex min-h-28 items-end bg-ink p-3 text-sm font-semibold leading-tight text-white sm:min-h-40 sm:p-4 sm:text-lg">
      {name}
    </div>
  );
}

function Gap({ handover, between }: { handover: Handover; between: [string, string] }) {
  const { name, owner } = handover;
  return (
    <div
      className={`flex flex-col justify-center p-2 text-xs leading-tight sm:p-3 sm:text-sm ${
        owner ? "text-quiet" : "tool-block bg-orange text-ink"
      }`}
    >
      <span className="font-semibold">{name}</span>
      <span className="sr-only">, between {between.join(" and ")}: </span>
      <span>{owner ? `Owned by ${owner.toLowerCase()}` : "No owner"}</span>
    </div>
  );
}

/** The vendors are the solid blocks; the white space between them is the subject. */
export default function VendorDrawing() {
  return (
    <div className="grid grid-cols-[1fr_6.25rem_1fr] font-display sm:grid-cols-[1fr_9rem_1fr]">
      <Vendor name={vendors.topLeft} />
      <Gap handover={handovers.top} between={[vendors.topLeft, vendors.topRight]} />
      <Vendor name={vendors.topRight} />

      <Gap handover={handovers.left} between={[vendors.topLeft, vendors.bottomLeft]} />
      <span className="min-h-20 sm:min-h-24" />
      <Gap handover={handovers.right} between={[vendors.topRight, vendors.bottomRight]} />

      <Vendor name={vendors.bottomLeft} />
      <Gap handover={handovers.bottom} between={[vendors.bottomLeft, vendors.bottomRight]} />
      <Vendor name={vendors.bottomRight} />
    </div>
  );
}
