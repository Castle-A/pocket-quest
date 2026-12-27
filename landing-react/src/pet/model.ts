import * as THREE from "three";
import type { Level } from "@/day/wallet";
import { body, crest, crown, eyes, feet, hat, headband, shell, wing, type Voxel } from "./voxels";

const cube = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ roughness: 0.75 });

/** One draw call per part, whatever its number of cubes. */
function part(voxels: Voxel[]): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(cube, material, voxels.length);
  const matrix = new THREE.Matrix4();
  const color = new THREE.Color();
  voxels.forEach((voxel, i) => {
    mesh.setMatrixAt(i, matrix.makeTranslation(voxel.x, voxel.y, voxel.z));
    mesh.setColorAt(i, color.set(voxel.color));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  return mesh;
}

function hinged(voxels: Voxel[], x: number, y: number): THREE.Group {
  const mesh = part(voxels);
  mesh.position.y = -y;
  const group = new THREE.Group();
  group.position.set(x, y - 1, 0);
  group.add(mesh);
  return group;
}

export type Pet = {
  root: THREE.Group;
  eyes: THREE.Object3D;
  wings: [THREE.Object3D, THREE.Object3D];
  dress: (level: Level) => void;
};

export function createPet(): Pet {
  const root = new THREE.Group();
  const face = part(eyes);
  const left = hinged(wing, 6, 2);
  const right = hinged(wing, -6, 2);
  const legs = part(feet);
  const egg = part(shell);
  const cap = part(hat);
  const band = part(headband);
  const tuft = part(crest);
  const king = part(crown);
  cap.rotation.z = -0.12;
  king.position.y = 6;
  root.add(part(body), face, left, right, legs, egg, cap, band, tuft, king);

  return {
    root,
    eyes: face,
    wings: [left, right],
    dress: (level) => {
      egg.visible = cap.visible = level === 0;
      legs.visible = left.visible = right.visible = level > 0;
      band.visible = level === 2;
      tuft.visible = level === 1 || level === 2;
      king.visible = level === 3;
      root.position.y = level === 3 ? -1.5 : 0;
    },
  };
}
