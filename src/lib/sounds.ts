import { useEffect, useSyncExternalStore } from "react";

export type SoundEffect = "correct" | "wrong" | "complete";
export const SOUND_STORAGE_KEY = "streakbook:sound-muted:v1";
/** Quiet, but loud enough to hear from a laptop sitting on a desk. */
export const SOUND_VOLUME = 0.09;
export const SOUND_NOTES = {
  correct: [{ frequency: 660, start: 0, duration: 0.22 }, { frequency: 880, start: 0.12, duration: 0.28 }],
  wrong: [{ frequency: 220, start: 0, duration: 0.32 }],
  complete: [{ frequency: 523.25, start: 0, duration: 0.22 }, { frequency: 659.25, start: 0.15, duration: 0.22 }, { frequency: 783.99, start: 0.3, duration: 0.22 }, { frequency: 1046.5, start: 0.45, duration: 0.35 }],
} as const;

type AudioContextCtor = typeof AudioContext;

/** Safari and older desktop browsers only expose the webkit-prefixed name. */
function audioContextCtor(): AudioContextCtor | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor };
  return w.AudioContext ?? w.webkitAudioContext;
}

let muted = false;
let context: AudioContext | undefined;
const listeners = new Set<() => void>();
function notify() { listeners.forEach((listener) => listener()); }
function readMuted() {
  try { return window.localStorage.getItem(SOUND_STORAGE_KEY) === "true"; }
  catch { return muted; }
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
function ensureContext(): AudioContext | undefined {
  const Ctor = audioContextCtor();
  if (!Ctor) return undefined;
  context ??= new Ctor();
  return context;
}

export function useSoundMuted() {
  const value = useSyncExternalStore(subscribe, () => muted, () => false);
  useEffect(() => {
    muted = readMuted();
    notify();
    const sync = (event: StorageEvent) => {
      if (event.key === SOUND_STORAGE_KEY || event.key === null) {
        muted = readMuted();
        notify();
      }
    };
    window.addEventListener("storage", sync);
    // Desktop browsers keep a fresh audio context asleep until a real gesture
    // wakes it, so wake it on the first tap/keypress instead of on the first
    // graded answer — that is where laptop sound used to get lost.
    const wake = () => primeAudio();
    window.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", wake);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
  }, []);
  return value;
}

/**
 * Create and wake the audio context from a user gesture so the first graded
 * answer has somewhere to play. Safe to call repeatedly.
 */
export function primeAudio() {
  if (typeof window === "undefined" || readMuted()) return;
  try {
    const audio = ensureContext();
    if (audio && audio.state !== "running") void audio.resume().catch(() => {});
  } catch { /* Audio is optional; never interrupt a lesson. */ }
}

export function toggleSoundMuted() {
  muted = !readMuted();
  try { window.localStorage.setItem(SOUND_STORAGE_KEY, String(muted)); } catch { /* In-memory preference still works. */ }
  if (muted && context) void context.suspend().catch(() => {});
  notify();
  // Unmuting from a click: play the chime back so the player can hear straight
  // away whether this device actually has sound coming out of it.
  if (!muted) playSound("correct");
}

/** Call only from a user interaction, never from render or an effect. */
export function playSound(effect: SoundEffect) {
  if (typeof window === "undefined" || readMuted()) return;
  try {
    const audio = ensureContext();
    if (!audio) return;
    const play = () => {
      // A suspended context silently swallows scheduled notes, so only write
      // notes once it is actually running.
      if (audio.state !== "running" || readMuted()) return;
      const now = audio.currentTime;
      for (const note of SOUND_NOTES[effect]) {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        const start = now + note.start;
        const end = start + note.duration;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(note.frequency, start);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(SOUND_VOLUME, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, end);
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
        oscillator.start(start);
        oscillator.stop(end);
      }
    };
    if (audio.state === "running") play();
    else void audio.resume().then(play).catch(() => {});
  } catch { /* Audio is optional; never interrupt a lesson. */ }
}
