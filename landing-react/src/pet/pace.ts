const WATCHED_FRAMES = 10;
const SLOWEST_FRAME_MS = 70;
/** Longer than this, the tab was hidden or the page was busy: the frame says nothing about the drawing. */
const PAUSE_MS = 1000;

/** Watches the first frames and answers true once, when they are too slow to be pleasant. */
export function createPace() {
  let last: number | null = null;
  let frames = 0;
  let total = 0;
  return (now: number): boolean => {
    const gap = last === null ? Infinity : now - last;
    last = now;
    if (frames >= WATCHED_FRAMES || gap > PAUSE_MS) return false;
    frames += 1;
    total += gap;
    return frames === WATCHED_FRAMES && total / frames > SLOWEST_FRAME_MS;
  };
}
