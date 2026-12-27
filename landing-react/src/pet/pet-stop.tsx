"use client";

import { PetPicture, poseOf } from "@/app-preview/pet-picture";
import { useDay } from "@/day/day-context";
import { petLevel } from "@/day/wallet";

/** Keeps a free place for the pet in a section, with a still picture until the live 3D one arrives. */
export function PetStop({ className = "" }: { className?: string }) {
  const { day } = useDay();
  return (
    <div data-pet-stop aria-hidden="true" className={`grid place-items-center ${className}`}>
      <PetPicture pose={poseOf(petLevel(day))} eager className="pet-drawing aspect-square h-auto w-[118%] max-w-none" />
    </div>
  );
}
