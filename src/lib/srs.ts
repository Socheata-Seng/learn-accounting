import type { CardState } from "./types";
import {
  BOX_INTERVALS_DAYS,
  BOX_STRENGTH,
  MAX_BOX,
  WRONG_ANSWER_DELAY_DAYS,
} from "@/config/learning";

export { BOX_INTERVALS_DAYS, MAX_BOX };
export const DAY = 86_400_000;

export function newCard(id: string, skillId: string): CardState {
  return { id, skillId, box: 0, due: 0, correctStreak: 0, lapses: 0, seen: 0 };
}

/** Leitner: correct → up one box (max 5); wrong → back to Box 1, due next day. */
export function schedule(card: CardState, correct: boolean, now = Date.now()): CardState {
  const next: CardState = { ...card, seen: card.seen + 1 };
  if (correct) {
    next.box = Math.min(MAX_BOX, Math.max(0, card.box) + 1);
    next.correctStreak = card.correctStreak + 1;
    next.due = now + (BOX_INTERVALS_DAYS[next.box] ?? 1) * DAY;
  } else {
    next.box = 1;
    next.correctStreak = 0;
    next.lapses = card.lapses + 1;
    next.due = now + WRONG_ANSWER_DELAY_DAYS * DAY;
  }
  return next;
}

export function isDue(card: CardState, now = Date.now()): boolean {
  return card.seen > 0 && card.due <= now;
}

/** Strength 0..1: unseen 0, Box 1 20% … Box 5 100%. */
export function strength(card: CardState | undefined): number {
  if (!card || card.seen === 0) return 0;
  return BOX_STRENGTH[Math.min(MAX_BOX, Math.max(1, card.box))] ?? 0;
}
