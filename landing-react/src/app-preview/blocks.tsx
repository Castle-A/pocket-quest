/** Progress drawn as a row of pixels: full, then paler for what was used, then grey for what remains. */
export function Blocks({ count, filled, used = filled, on = "bg-cobalt", half = "bg-cobalt/30", off = "bg-ink/12", className = "h-4" }: { count: number; filled: number; used?: number; on?: string; half?: string; off?: string; className?: string }) {
  return (
    <div aria-hidden="true" className="flex gap-1">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={`flex-1 transition-colors ${className} ${i < filled ? on : i < used ? half : off}`} />
      ))}
    </div>
  );
}
