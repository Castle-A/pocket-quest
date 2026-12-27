import assert from "node:assert/strict";
import { test } from "node:test";
import { countGrains, fall, fullGlass, grainsAbove, GRAINS_PER_SECOND, isInside, turnOver, TURN_SECONDS, WIDTH } from "../src/hourglass/sand";

test("a glass empties in one minute without losing a grain or letting one out", () => {
  const sand = fullGlass();
  const total = countGrains(sand);
  let due = 0;
  for (let step = 0; step < (TURN_SECONDS + 2) * 30; step++) {
    due += GRAINS_PER_SECOND / 30;
    due -= fall(sand, Math.floor(due));
    if (step === (TURN_SECONDS / 2) * 30) assert.ok(Math.abs(grainsAbove(sand) - total / 2) < total * 0.05);
  }
  assert.equal(grainsAbove(sand), 0);
  assert.equal(countGrains(sand), total);
  sand.forEach((grain, i) => assert.ok(!grain || isInside(i % WIDTH, Math.floor(i / WIDTH))));
});

test("the sand sinks evenly on both sides", () => {
  const sand = fullGlass();
  for (let step = 0; step < 800; step++) fall(sand, step % 4 === 0 ? 1 : 0);
  let lean = 0;
  sand.subarray(0, WIDTH * 26).forEach((grain, i) => (lean += grain * ((i % WIDTH) - (WIDTH - 1) / 2)));
  assert.ok(Math.abs(lean / grainsAbove(sand)) < 1.5);
});

test("no grain passes the neck when none is due", () => {
  const sand = fullGlass();
  const above = grainsAbove(sand);
  for (let step = 0; step < 50; step++) assert.equal(fall(sand, 0), 0);
  assert.equal(grainsAbove(sand), above);
});

test("turned over, the sand is back on top", () => {
  const sand = turnOver(fullGlass());
  assert.equal(grainsAbove(sand), 0);
  assert.equal(grainsAbove(turnOver(sand)), countGrains(sand));
});
