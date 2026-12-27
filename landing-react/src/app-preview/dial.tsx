const MARKS = 40;

/** Ring made of pixels: one square per slice of the session or of the daily goal. */
export function Dial({ done }: { done: number }) {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className="absolute inset-0 size-full">
      {Array.from({ length: MARKS }, (_, i) => {
        const angle = (i / MARKS) * Math.PI * 2 - Math.PI / 2;
        const [x, y] = [Math.cos(angle) * 45, Math.sin(angle) * 45].map((value) => Math.round(value * 10) / 10);
        return <rect key={i} x={x - 2.2} y={y - 2.2} width="4.4" height="4.4" className={i < done * MARKS ? "fill-sun" : "fill-cream/20"} />;
      })}
    </svg>
  );
}
