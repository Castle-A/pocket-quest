import assert from "node:assert/strict";
import { test } from "node:test";
import { createPace } from "../src/pet/pace";

const run = (gaps: number[]) => {
  const tooSlow = createPace();
  let now = 0;
  return [0, ...gaps].map((gap) => tooSlow((now += gap))).filter(Boolean).length;
};

test("a smooth pet keeps its 3D", () => assert.equal(run(Array(60).fill(16)), 0));
test("a slow pet is reported once", () => assert.equal(run(Array(60).fill(120)), 1));
test("a hidden tab does not count as slow", () => assert.equal(run([16, 5000, ...Array(30).fill(16)]), 0));
