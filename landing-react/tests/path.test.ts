import assert from "node:assert/strict";
import { test } from "node:test";
import { placeOf, type Stop } from "../src/pet/path";

const stops = (scroll: number): Stop[] => [
  { top: -scroll, bottom: 1000 - scroll, box: { x: 100, y: 500 - scroll, size: 200 } },
  { top: 1000 - scroll, bottom: 2000 - scroll, box: { x: 900, y: 1500 - scroll, size: 400 } },
];

test("the pet stays in its section's place while that section is on screen", () => {
  assert.deepEqual(placeOf(stops(0), 1000), { x: 100, y: 500, size: 200, from: 0, to: 1, travel: 0 });
  assert.deepEqual(placeOf(stops(1000), 1000), { x: 900, y: 500, size: 400, from: 1, to: 1, travel: 0 });
});

test("halfway, it is between both places", () => {
  const place = placeOf(stops(500), 1000);
  assert.equal(place.travel, 0.5);
  assert.equal(place.x, 500);
  assert.equal(place.size, 300);
});

test("it never jumps while scrolling", () => {
  for (let scroll = 0; scroll < 1000; scroll += 5) {
    const [a, b] = [placeOf(stops(scroll), 1000), placeOf(stops(scroll + 5), 1000)];
    assert.ok(Math.abs(a.x - b.x) < 25 && Math.abs(a.y - b.y) < 45, `jump at ${scroll}`);
  }
});

test("it does not fly over content that sits between two sections", () => {
  const apart = (scroll: number): Stop[] => [
    { top: -scroll, bottom: 1000 - scroll, box: { x: 100, y: 500 - scroll, size: 200 } },
    { top: 4000 - scroll, bottom: 5000 - scroll, box: { x: 900, y: 4500 - scroll, size: 400 } },
  ];
  assert.deepEqual(placeOf(apart(1500), 1000), { x: 100, y: -1000, size: 200, from: 0, to: 0, travel: 0 });
  assert.deepEqual(placeOf(apart(3500), 1000), { x: 900, y: 1000, size: 400, from: 1, to: 1, travel: 0 });
});
