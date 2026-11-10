import { useEffect, useSyncExternalStore } from "react";

export type SoundEffect = "correct" | "wrong" | "complete";
export const SOUND_STORAGE_KEY = "streakbook:sound-muted:v1";
export const SOUND_VOLUME = 0.035;
export const SOUND_NOTES = {
  correct: [{ frequency: 660, start: 0, duration: 0.22 }, { frequency: 880, start: 0.12, duration: 0.28 }],
  wrong: [{ frequency: 220, start: 0, duration: 0.32 }],
  complete: [{ frequency: 523.25, start: 0, duration: 0.22 }, { frequency: 659.25, start: 0.15, duration: 0.22 }, { frequency: 783.99, start: 0.3, duration: 0.22 }, { frequency: 1046.5, start: 0.45, duration: 0.35 }],
} as const;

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
    return () => window.removeEventListener("storage", sync);
  }, []);
  return value;
}

export function toggleSoundMuted() {
  muted = !readMuted();
  try { window.localStorage.setItem(SOUND_STORAGE_KEY, String(muted)); } catch { /* In-memory preference still works. */ }
  if (muted && context) void context.suspend().catch(() => {});
  notify();
}

/** Call only from a user interaction, never from render or an effect. */
export function playSound(effect: SoundEffect) {
  if (typeof window === "undefined" || readMuted()) return;
  try {
    if (!window.AudioContext) return;
    context ??= new window.AudioContext();
    const audio = context;
    const play = () => {
      if (readMuted()) return;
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