"use client";

import { useDay } from "@/day/day-context";
import { petLevel } from "@/day/wallet";
import { drawingOf } from "./drawing";

/** Keeps a free place for the pet in a section, with a flat drawing until the 3D one arrives. */
export function PetStop({ className }: { className?: string }) {
  const { day } = useDay();
  return (
    <div data-pet-stop aria-hidden="true" className={className}>
      <svg viewBox="-9 -10 19 19" shapeRendering="crispEdges" className="pet-drawing h-full w-full">
        {drawingOf(petLevel(day)).map(({ color, d }) => (
          <path key={color} fill={color} d={d} />
        ))}
      </svg>
    </div>
  );
}
