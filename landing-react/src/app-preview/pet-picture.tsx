import type { Level } from "@/day/wallet";

export type Pose = "egg" | "chick" | "band" | "crown" | "sleep" | "cheer";
export const poseOf = (level: Level): Pose => (["egg", "chick", "band", "crown"] as const)[level];

/** Still picture of the 3D chick, rendered from the cubes of `src/pet/model.ts`. */
export function PetPicture({ pose, className, eager = false }: { pose: Pose; className?: string; eager?: boolean }) {
  return <img src={`/pet/${pose}.webp`} alt="" width={480} height={480} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" draggable={false} className={className} />;
}
