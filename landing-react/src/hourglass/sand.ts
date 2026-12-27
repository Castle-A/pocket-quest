/** A pixel hourglass: grains on a grid that fall, slide and pass the neck one by one. */
export const WIDTH = 31;
export const HEIGHT = 53;
export const TURN_SECONDS = 60;

const MIDDLE_X = (WIDTH - 1) / 2;
const NECK = (HEIGHT - 1) / 2;
const WIDEST = 13;

/** Inside of the glass: two bulbs that narrow down to a neck one grain wide. */
export function isInside(x: number, y: number): boolean {
  if (y < 0 || y >= HEIGHT) return false;
  const fromNeck = Math.abs(y - NECK);
  const half = Math.min(WIDEST, Math.max(0, fromNeck - 1));
  return Math.abs(x - MIDDLE_X) <= half;
}

export type Sand = Uint8Array;
const at = (x: number, y: number) => y * WIDTH + x;

/** All the sand in the upper bulb, with some empty glass above it. */
export function fullGlass(): Sand {
  const sand = new Uint8Array(WIDTH * HEIGHT);
  for (let y = 7; y < NECK; y++) for (let x = 0; x < WIDTH; x++) if (isInside(x, y)) sand[at(x, y)] = 1;
  return sand;
}

export const countGrains = (sand: Sand, from = 0, to = HEIGHT) => sand.subarray(from * WIDTH, to * WIDTH).reduce((sum, grain) => sum + grain, 0);
export const grainsAbove = (sand: Sand) => countGrains(sand, 0, NECK);
export const GRAINS_PER_SECOND = countGrains(fullGlass()) / TURN_SECONDS;

/** Moves every grain by at most one cell. Only `passes` grains may enter the neck. Returns how many did. */
export function fall(sand: Sand, passes: number, random: () => number = Math.random): number {
  let passed = 0;
  for (let y = HEIGHT - 2; y >= 0; y--) {
    const entersNeck = y + 1 === NECK;
    // Sweeping always the same way would pile the sand up on one side.
    const leftToRight = random() < 0.5;
    for (let i = 0; i < WIDTH; i++) {
      const x = leftToRight ? i : WIDTH - 1 - i;
      if (!sand[at(x, y)] || (entersNeck && passed >= passes)) continue;
      const side = random() < 0.5 ? -1 : 1;
      const next = [x, x + side, x - side].find((nx) => isInside(nx, y + 1) && !sand[at(nx, y + 1)]);
      if (next === undefined) continue;
      sand[at(x, y)] = 0;
      sand[at(next, y + 1)] = 1;
      if (entersNeck) passed += 1;
    }
  }
  return passed;
}

/** Half a turn: what was at the bottom is now at the top. */
export const turnOver = (sand: Sand): Sand => sand.slice().reverse();
