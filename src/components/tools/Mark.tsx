const fills: Record<string, string> = { "#": "#1a1a1a", o: "#E8632B", "-": "#D6D4CF" };

/** A tool's small drawing: squares on a grid, like the logo. Decorative, so hidden from readers. */
export default function Mark({ rows, className }: { rows: string[]; className?: string }) {
  const pitch = 12;
  return (
    <svg
      viewBox={`0 0 ${rows[0].length * pitch - 2} ${rows.length * pitch - 2}`}
      className={className}
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        [...row].map((cell, x) =>
          fills[cell] ? (
            <rect key={`${x}-${y}`} x={x * pitch} y={y * pitch} width="10" height="10" fill={fills[cell]} />
          ) : null
        )
      )}
    </svg>
  );
}
