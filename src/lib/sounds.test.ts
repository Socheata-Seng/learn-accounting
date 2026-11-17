// @ts-nocheck -- run with: bun test ./src/lib/sounds.test.ts
import { afterEach, describe, expect, it } from "bun:test";
import { playSound, SOUND_NOTES, SOUND_STORAGE_KEY, SOUND_VOLUME, toggleSoundMuted } from "./sounds";

afterEach(() => { delete globalThis.window; });

describe("gentle sound effects", () => {
  for (const effect of ["correct", "wrong", "complete"]) {
    it(`${effect} ends in less than one second`, () => {
      expect(Math.max(...SOUND_NOTES[effect].map((n) => n.start + n.duration))).toBeLessThan(1);
    });
  }
  it("keeps each sine tone at a low volume", () => {
    expect(SOUND_VOLUME).toBe(0.09);
    expect(SOUND_VOLUME).toBeLessThan(0.15);
  });
  it("persists mute and unmute independently of progress", () => {
    const storage = new Map();
    globalThis.window = { localStorage: { getItem: (key) => storage.get(key), setItem: (key, value) => storage.set(key, value) } };
    toggleSoundMuted();
    expect(storage.get(SOUND_STORAGE_KEY)).toBe("true");
    toggleSoundMuted();
    expect(storage.get(SOUND_STORAGE_KEY)).toBe("false");
  });
  it("does not create audio when muted", () => {
    let created = 0;
    globalThis.window = { localStorage: { getItem: () => "true" }, AudioContext: class { constructor() { created++; } } };
    playSound("correct");
    playSound("wrong");
    playSound("complete");
    expect(created).toBe(0);
  });
  it("is safe without browser audio support", () => {
    expect(() => playSound("correct")).not.toThrow();
  });
});
