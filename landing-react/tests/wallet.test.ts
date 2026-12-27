import assert from "node:assert/strict";
import { test } from "node:test";
import { balance, DAILY_CAP, earned, NEW_DAY, petLevel, QUESTS, scroll, toggleQuest } from "../src/day/wallet";

const everything = QUESTS.reduce((day, quest) => toggleQuest(day, quest.id), NEW_DAY);

test("a quest earns its minutes, and gives them back when unticked", () => {
  const day = toggleQuest(NEW_DAY, "read");
  assert.equal(balance(day), 20);
  assert.deepEqual(toggleQuest(day, "read"), NEW_DAY);
});

test("the daily ceiling holds, even when every quest is done", () => {
  assert.ok(QUESTS.reduce((sum, quest) => sum + quest.minutes, 0) > DAILY_CAP);
  assert.equal(earned(everything), DAILY_CAP);
});

test("scrolling spends minutes and stops at zero", () => {
  const day = scroll(scroll(toggleQuest(NEW_DAY, "walk")));
  assert.equal(day.spent, 15);
  assert.equal(balance(scroll(day)), 0);
});

test("unticking a quest never leaves a debt", () => {
  const day = toggleQuest(scroll(toggleQuest(NEW_DAY, "walk")), "walk");
  assert.deepEqual(day, NEW_DAY);
});

test("the pet grows with the day", () => {
  assert.equal(petLevel(NEW_DAY), 0);
  assert.equal(petLevel(toggleQuest(NEW_DAY, "breathe")), 1);
  assert.equal(petLevel(toggleQuest(toggleQuest(NEW_DAY, "walk"), "read")), 2);
  assert.equal(petLevel(everything), 3);
});
