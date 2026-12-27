export type Box = { x: number; y: number; size: number };
/** A page section and the place it keeps free for the pet, in screen pixels. */
export type Stop = { top: number; bottom: number; box: Box };
export type Place = Box & { from: number; to: number; travel: number };

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Where the pet stands: in its section's free place, or on its way to the next one while the border crosses mid-screen. When other content separates two sections, it does not fly over it: it waits in the nearest one. */
export function placeOf(stops: readonly Stop[], viewport: number): Place {
  const middle = viewport / 2;
  const reach = viewport * 0.3;
  for (let i = 0; i < stops.length - 1; i++) {
    const gap = stops[i + 1].top - stops[i].bottom;
    if (gap > viewport / 4) {
      if (middle < stops[i].bottom + gap / 2) return { ...stops[i].box, from: i, to: i, travel: 0 };
      continue;
    }
    const distance = middle - stops[i].bottom;
    if (distance >= reach) continue;
    const travel = Math.max(0, (distance + reach) / (2 * reach));
    const t = ease(travel);
    const [a, b] = [stops[i].box, stops[i + 1].box];
    return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), size: mix(a.size, b.size, t), from: i, to: i + 1, travel };
  }
  const last = stops.length - 1;
  return { ...stops[last].box, from: last, to: last, travel: 0 };
}
