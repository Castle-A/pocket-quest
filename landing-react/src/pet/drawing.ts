import type { Level } from "@/day/wallet";
import { body, COLORS, crest, crown, eyes, feet, frontView, hat, headband, shell, wing, type Voxel } from "./voxels";

/** Without shading, the white shell would vanish on the cream page. */
const FLAT_SHELL = "#e3def5";

const move = (voxels: Voxel[], dx: number, dy: number) => voxels.map((voxel) => ({ ...voxel, x: voxel.x + dx, y: voxel.y + dy }));

const chick = [body, eyes, feet, move(wing, 6, -1), move(wing, -6, -1)];
const outfits: Voxel[][][] = [[body, eyes, shell, hat], [...chick, crest], [...chick, crest, headband], [...chick, move(crown, 0, 6)]];

/** One path per colour, neighbours in a row merged: a few hundred bytes instead of one element per cube. */
function toPaths(voxels: Voxel[]) {
  const paths = new Map<string, string>();
  const cells = [...voxels].sort((a, b) => a.y - b.y || a.x - b.x);
  for (let i = 0; i < cells.length; ) {
    const { x, y, color } = cells[i];
    const fill = color === COLORS.shell ? FLAT_SHELL : color;
    let width = 1;
    while (cells[i + width]?.y === y && cells[i + width].x === x + width && cells[i + width].color === color) width += 1;
    paths.set(fill, `${paths.get(fill) ?? ""}M${x} ${-y}h${width}v1h-${width}z`);
    i += width;
  }
  return [...paths].map(([color, d]) => ({ color, d }));
}

const drawings = outfits.map((parts) => toPaths(frontView(parts)));

/** Flat front view of the pet, dressed for its level. */
export const drawingOf = (level: Level) => drawings[level];
