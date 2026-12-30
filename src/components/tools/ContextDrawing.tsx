import { context } from "@/data/worked-example";

export default function ContextDrawing() {
  return (
    <dl className="border-t-2 border-ink font-display">
      {context.map((c) => (
        <div key={c.name} className="grid grid-cols-2 gap-4 border-b border-stone py-3">
          <dt className="text-quiet">{c.name}</dt>
          <dd className="font-semibold">{c.answer}</dd>
        </div>
      ))}
    </dl>
  );
}
