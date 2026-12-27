/** The chick, described as cubes on a grid: x to its left, y up, z towards the viewer. */
export type Voxel = { x: number; y: number; z: number; color: string };

export const COLORS = {
  body: "#ffc931",
  bodyDark: "#f5b112",
  belly: "#ffe08a",
  beak: "#ff7a1a",
  eye: "#14130f",
  glint: "#ffffff",
  cheek: "#ff9a76",
  shell: "#fff8e8",
  spot: "#9db4ff",
  coral: "#ff5a4e",
} as const;

type Shape = (x: number, y: number, z: number) => string | null;

/** Fills a box with cubes, keeping only those that can be seen. */
function fill(half: number, shape: Shape): Voxel[] {
  const range = Array.from({ length: half * 2 + 1 }, (_, i) => i - half);
  const solid = (x: number, y: number, z: number) => shape(x, y, z) !== null;
  const voxels: Voxel[] = [];
  for (const x of range)
    for (const y of range)
      for (const z of range) {
        const color = shape(x, y, z);
        const hidden =
          solid(x + 1, y, z) && solid(x - 1, y, z) && solid(x, y + 1, z) && solid(x, y - 1, z) && solid(x, y, z + 1) && solid(x, y, z - 1);
        if (color && !hidden) voxels.push({ x, y, z, color });
      }
  return voxels;
}

/** Rounded box: 1 on the surface, less inside. */
const rounded = (x: number, y: number, z: number, rx: number, ry: number, rz: number) =>
  Math.abs(x / rx) ** 3 + Math.abs(y / ry) ** 3 + Math.abs(z / rz) ** 3;

const list = (color: string, cells: [number, number, number][]): Voxel[] => cells.map(([x, y, z]) => ({ x, y, z, color }));

export const body = fill(6, (x, y, z) => {
  if (rounded(x, y, z, 5.4, 5.2, 4.9) > 1) return null;
  if (z >= 3 && y <= -1 && Math.abs(x) <= 2) return COLORS.belly;
  return (x * 7 + y * 3 + z * 5) % 11 === 0 ? COLORS.bodyDark : COLORS.body;
}).concat(
  list(COLORS.cheek, [[4, 0, 4], [-4, 0, 4]]),
  list(COLORS.beak, [[-1, 0, 5], [0, 0, 5], [1, 0, 5], [0, 0, 6], [0, -1, 5]]),
);

/** Tuft of feathers, tucked away under the shell or the crown. */
export const crest = list(COLORS.bodyDark, [[0, 6, 0], [0, 7, 0], [1, 6, 0], [-1, 6, -1], [0, 7, -1]]);

export const eyes = [2, -3].flatMap((x) => [
  ...list(COLORS.eye, [[x, 1, 5], [x + 1, 1, 5], [x, 2, 5], [x + 1, 2, 5], [x, 3, 5]]),
  ...list(COLORS.glint, [[x + 1, 3, 5]]),
]);

/** One wing, hinged at its top; the other one is its mirror image. */
export const wing = fill(3, (x, y, z) => (x === 0 && rounded(0, y, z, 1, 2.6, 2.4) <= 1 ? COLORS.bodyDark : null));

export const feet = [2, -2].flatMap((x) => list(COLORS.beak, [[x, -6, 1], [x, -6, 2], [x - 1, -6, 3], [x + 1, -6, 3], [x, -6, 3]]));

const shellColor = (x: number, y: number, z: number) => ((x * 5 + y * 7 + z * 3) % 13 === 0 ? COLORS.spot : COLORS.shell);
const inShell = (x: number, y: number, z: number) => rounded(x, y, z, 6.4, 6.6, 6.1) <= 1 && rounded(x, y, z, 5.4, 5.6, 5.1) > 1;

/** Lower half of the egg, with a broken rim. */
export const shell = fill(7, (x, y, z) => (inShell(x, y, z) && y <= -2 + (Math.abs(x + z) % 3 === 0 ? 1 : 0) ? shellColor(x, y, z) : null));

/** Piece of shell worn as a hat. */
export const hat = fill(7, (x, y, z) => (inShell(x, y, z) && y >= 5 - (Math.abs(x - z) % 3 === 0 ? 1 : 0) ? shellColor(x, y, z) : null));

export const headband = fill(7, (x, y, z) => (y === 4 && rounded(x, 0, z, 5.4, 1, 4.9) <= 1 && rounded(x, 0, z, 4.4, 1, 3.9) > 1 ? COLORS.coral : null)).concat(
  list(COLORS.coral, [[5, 4, -2], [6, 4, -2], [6, 3, -2], [6, 5, -2]]),
);

export const crown = fill(4, (x, y, z) => {
  const ring = Math.max(Math.abs(x), Math.abs(z)) === 3;
  if (!ring || y < 0 || y > 2) return null;
  if (y === 2 && (x + z) % 2 !== 0) return null;
  return y === 0 && (x === 0 || z === 0) ? COLORS.shell : COLORS.coral;
});

/** Front view on a flat grid, for the drawing shown before (or without) 3D. */
export function frontView(parts: Voxel[][]): Voxel[] {
  const nearest = new Map<string, Voxel>();
  for (const voxel of parts.flat()) {
    const key = `${voxel.x},${voxel.y}`;
    const seen = nearest.get(key);
    if (!seen || seen.z < voxel.z) nearest.set(key, voxel);
  }
  return [...nearest.values()];
}
