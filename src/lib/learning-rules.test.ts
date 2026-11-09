// @ts-nocheck -- run with: bun test ./src/lib/learning-rules.test.ts
import { describe, expect, it } from "bun:test";
import { DAY, newCard, schedule, strength } from "./srs";
import { rankFor } from "./ranks";

describe("Leitner boxes", () => {
  it("correct answer on a new question moves to Box 1, due in 1 day", () => {
    const c = schedule(newCard("q", "s"), true, 0);
    expect(c.box).toBe(1);
    expect(c.due).toBe(1 * DAY);
  });
  it("Box 4 correct moves to Box 5, due in 30 days", () => {
    const c = schedule({ ...newCard("q", "s"), box: 4, seen: 3 }, true, 0);
    expect(c.box).toBe(5);
    expect(c.due).toBe(30 * DAY);
  });
  it("wrong answer returns to Box 1, due next day", () => {
    const c = schedule({ ...newCard("q", "s"), box: 4, seen: 3, correctStreak: 2 }, false, 0);
    expect(c.box).toBe(1);
    expect(c.due).toBe(DAY);
    expect(c.correctStreak).toBe(0);
  });
  it("strength: unseen 0%, Box 3 60%", () => {
    expect(strength(newCard("q", "s"))).toBe(0);
    expect(strength({ ...newCard("q", "s"), box: 3, seen: 1 })).toBe(0.6);
  });
});

describe("ranks", () => {
  it("uses 0/15/40/70/95% thresholds", () => {
    expect(rankFor(0.39).name).toBe("Junior Accountant");
    expect(rankFor(0.4).name).toBe("Senior Accountant");
    expect(rankFor(0.7).name).toBe("Controller");
    expect(rankFor(0.95).name).toBe("CFO");
  });
});
