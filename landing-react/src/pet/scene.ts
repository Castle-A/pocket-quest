import * as THREE from "three";
import type { Level } from "@/day/care";
import { createPet } from "./model";
import { createPace } from "./pace";
import { placeOf, type Stop } from "./path";

/** Height of the drawn pet, in cubes, that fills its place on the page. */
const PET_CUBES = 17;
/** Room around the pet for its jumps, wings and crown, as a share of its size. */
const MARGIN = 1.75;
/** While nothing but its breathing moves, half the frames are enough. */
const IDLE_FRAME_MS = 30;
/** Which way it looks in each section, from the hero to the footer. */
const YAW = [-0.35, -0.3, 0.45, -0.35, 0];
/** Three pecks in a row. */
const MEAL_SECONDS = 1.2;

type Options = { canvas: HTMLCanvasElement; stops: HTMLElement[]; still: boolean; onReady: () => void; onSlow: () => void };
export type PetScene = { setLevel: (level: Level) => void; eat: () => void; dispose: () => void };

function readStops(places: HTMLElement[]): Stop[] {
  return places.map((place) => {
    const section = place.closest("[data-section]")!.getBoundingClientRect();
    const rect = place.getBoundingClientRect();
    return {
      top: section.top,
      bottom: section.bottom,
      box: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, size: Math.min(rect.width, rect.height) },
    };
  });
}

/** Draws the pet on a small canvas moved over the page: it follows the scroll from place to place, looks at the pointer and reacts to the day. */
export function createScene({ canvas, stops, still, onReady, onSlow }: Options): PetScene {
  // without a graphics card this throws, and the page keeps its flat drawings instead of stuttering
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, failIfMajorPerformanceCaveat: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
  const sun = new THREE.DirectionalLight("#fff6e6", 2.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  sun.shadow.normalBias = 0.6;
  sun.shadow.intensity = 0.3;
  const holder = new THREE.Group();
  const pet = createPet();
  holder.add(pet.root);
  scene.add(new THREE.HemisphereLight("#ffffff", "#ffe9c4", 2.3), sun, sun.target, holder);

  const pointer = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  let level: Level | null = null;
  let jumpAt = -10;
  let ateAt = -10;
  let frame = 0;
  const tooSlow = createPace();
  let last = 0;
  let side = 0;
  let scrolled = -1;
  let shown = true;

  const onPointer = (event: PointerEvent) => {
    pointer.x = (event.clientX / innerWidth) * 2 - 1;
    pointer.y = (event.clientY / innerHeight) * 2 - 1;
  };
  const onResize = () => {
    side = Math.ceil(Math.max(...readStops(stops).map((stop) => stop.box.size)) * MARGIN);
    renderer.setSize(side, side);
    Object.assign(camera, { left: -side / 2, right: side / 2, top: side / 2, bottom: -side / 2 });
    camera.updateProjectionMatrix();
    scrolled = -1;
  };

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const time = now / 1000;
    const jump = Math.min(1, (time - jumpAt) / 0.7);
    const eating = !still && time - ateAt < MEAL_SECONDS;
    const calm = scrollY === scrolled && jump === 1 && !eating && Math.abs(pointer.x - look.x) + Math.abs(pointer.y - look.y) < 0.02;
    if (calm && (!shown || now - last * 1000 < IDLE_FRAME_MS)) return;
    if (!calm && tooSlow(now)) return onSlow();
    const delta = Math.min(time - last, 0.05);
    last = time;
    scrolled = scrollY;

    const places = readStops(stops);
    const place = placeOf(places, innerHeight);
    const flying = Math.sin(place.travel * Math.PI);
    // on narrow screens the pet would fly over the text: it shrinks away and pops up again instead
    const hops = still || innerWidth < 900;
    const spot = hops && place.from !== place.to ? places[place.travel < 0.5 ? place.from : place.to].box : place;
    const pop = hops ? Math.max(0, 1 - flying * 1.4) : 1 + flying * 0.12;
    const unit = (spot.size / PET_CUBES) * pop * (level === 0 ? 0.94 : 0.94 + (level ?? 0) * 0.02);

    shown = unit > 0.01 && spot.y > -spot.size && spot.y < innerHeight + spot.size;
    canvas.style.opacity = shown ? "1" : "0";
    if (!shown) return;

    const hop = still ? 0 : Math.sin(jump * Math.PI);
    const peck = eating ? Math.sin(((time - ateAt) / MEAL_SECONDS) * Math.PI * 3) ** 2 : 0;
    const breathe = still ? 0 : Math.sin(time * 2.2);
    const follow = 1 - Math.exp(-delta * 6);
    look.x += ((still ? 0 : pointer.x) - look.x) * follow;
    look.y += ((still ? 0 : pointer.y) - look.y) * follow;
    const yaw = YAW[place.from] + (YAW[place.to] - YAW[place.from]) * place.travel;

    canvas.style.transform = `translate(${spot.x - side / 2}px, ${spot.y - side / 2}px)`;
    holder.position.y = hop * unit * 4 + breathe * unit * 0.15;
    holder.scale.set(unit * (1 - hop * 0.05), unit * (1 + hop * 0.08 + breathe * 0.008), unit);
    holder.rotation.set(0.16 + look.y * 0.18 + peck * 0.55, yaw + look.x * 0.45 + (still ? 0 : flying * 1.2), still ? 0 : hop * 0.12);

    const blink = !still && time % 4.3 < 0.13;
    pet.eyes.scale.y = blink ? 0.2 : 1;
    pet.eyes.position.y = blink ? 1.4 : 0;
    const flap = still ? 0.12 : 0.12 + (hop + flying) * (0.6 + Math.sin(time * 28) * 0.5);
    pet.wings[0].rotation.z = flap;
    pet.wings[1].rotation.z = -flap;

    sun.position.set(-spot.size * 0.25, spot.size * 0.75, spot.size);
    const reach = spot.size * 0.8;
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0, far: spot.size * 3 });
    sun.shadow.camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };

  onResize();
  addEventListener("resize", onResize);
  addEventListener("pointermove", onPointer, { passive: true });
  frame = requestAnimationFrame((now) => {
    draw(now);
    onReady();
  });

  return {
    setLevel: (next) => {
      if (level !== null && next !== level) jumpAt = performance.now() / 1000;
      level = next;
      pet.dress(next);
    },
    eat: () => {
      ateAt = performance.now() / 1000;
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", onResize);
      removeEventListener("pointermove", onPointer);
      renderer.dispose();
    },
  };
}
