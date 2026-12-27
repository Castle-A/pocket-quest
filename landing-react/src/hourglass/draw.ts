import { HEIGHT, isInside, WIDTH, type Sand } from "./sand";

/** Room around the glass for its outline and its two wooden ends. */
const MARGIN_X = 2;
const MARGIN_Y = 4;
export const CANVAS_WIDTH = WIDTH + MARGIN_X * 2;
export const CANVAS_HEIGHT = HEIGHT + MARGIN_Y * 2;

const INK = "#14130f";
const GLASS = "#fbf6e9";
const SAND = ["#ffc931", "#ffc931", "#f5b112", "#ffd95e"];

/** One canvas pixel per grain: the page enlarges it without smoothing. */
export function drawHourglass(context: CanvasRenderingContext2D, sand: Sand) {
  context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  const dot = (x: number, y: number, color: string) => {
    context.fillStyle = color;
    context.fillRect(x + MARGIN_X, y + MARGIN_Y, 1, 1);
  };
  for (let y = 0; y < HEIGHT; y++)
    for (let x = -1; x <= WIDTH; x++) {
      if (isInside(x, y)) dot(x, y, sand[y * WIDTH + x] ? SAND[(x * 7 + y * 5) % SAND.length] : GLASS);
      else if (isInside(x - 1, y) || isInside(x + 1, y) || isInside(x, y - 1) || isInside(x, y + 1)) dot(x, y, INK);
    }
  context.fillStyle = INK;
  for (const top of [0, CANVAS_HEIGHT - MARGIN_Y]) {
    context.fillRect(0, top, CANVAS_WIDTH, MARGIN_Y);
  }
  context.fillStyle = "#ff7a66";
  context.fillRect(1, 1, CANVAS_WIDTH - 2, 2);
  context.fillRect(1, CANVAS_HEIGHT - 3, CANVAS_WIDTH - 2, 2);
}
