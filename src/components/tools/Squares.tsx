/** A run of `count` squares. Decorative: say the number in text beside it. */
export default function Squares({
  count,
  className = "bg-ink",
  size = "h-4 w-4",
}: {
  count: number;
  className?: string;
  size?: string;
}) {
  return Array.from({ length: count }, (_, i) => (
    <span key={i} aria-hidden="true" className={`tool-block block flex-shrink-0 ${size} ${className}`} style={{ animationDelay: `${i * 40}ms` }} />
  ));
}
