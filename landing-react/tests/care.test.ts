import assert from "node:assert/strict";
import { test } from "node:test";
import { DAILY_GOAL, duration, earned, feed, minutesAway, NEW_DAY, petLevel, QUESTS, toggleQuest, toGive } from "../src/day/care";

const everything = QUESTS.reduce((day, quest) => toggleQuest(day, quest.id), NEW_DAY);

test("a quest earns its XP, and gives it back when unticked", () => {
  const day = toggleQuest(NEW_DAY, "read");
  assert.equal(toGive(day), 20);
  assert.deepEqual(toggleQuest(day, "read"), NEW_DAY);
});

test("the daily goal is also the ceiling, even when every quest is done", () => {
  assert.ok(QUESTS.reduce((sum, quest) => sum + quest.xp, 0) > DAILY_GOAL);
  assert.equal(earned(everything), DAILY_GOAL);
});

test("feeding uses XP and stops at zero", () => {
  const day = feed(feed(toggleQuest(NEW_DAY, "dinner")));
  assert.equal(day.fed, 15);
  assert.equal(toGive(feed(day)), 0);
});

test("unticking a quest never leaves a debt", () => {
  assert.deepEqual(toggleQuest(feed(toggleQuest(NEW_DAY, "walk")), "walk"), NEW_DAY);
});

test("feeding never makes the chick smaller", () => {
  assert.equal(petLevel(feed(feed(everything))), 3);
});

test("the pet grows with the day", () => {
  assert.equal(petLevel(NEW_DAY), 0);
  assert.equal(petLevel(toggleQuest(NEW_DAY, "breathe")), 1);
  assert.equal(petLevel(toggleQuest(toggleQuest(NEW_DAY, "walk"), "read")), 2);
  assert.equal(petLevel(everything), 3);
});

test("time away adds up, sleep aside", () => {
  assert.equal(minutesAway(toggleQuest(NEW_DAY, "sleep")), 0);
  assert.equal(minutesAway(everything), 140);
  assert.deepEqual([0, 35, 60, 65, 140].map((m) => duration(m, "h", "min")), ["0 min", "35 min", "1 h", "1 h 05", "2 h 20"]);
});
