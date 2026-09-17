import type { CardState } from "./types";

/** Leitner intervals in days, indexed by box (1..5). */
export const BOX_INTERVALS_DAYS = [0, 0, 1, 3, 7, 16];
export const MAX_BOX = 5;
export const DAY = 86_400_000;

export function newCard(id: string, skillId: string): CardState {
  return { id, skillId, box: 1, due: 0, correctStreak: 0, lapses: 0, seen: 0 };
}

/** Simplified Leitner / SM-2 hybrid: promote on correct, reset to box 1 on miss. */
export function schedule(card: CardState, correct: boolean, now = Date.now()): CardState {
  const next: CardState = { ...card, seen: card.seen + 1 };
  if (correct) {
    next.box = Math.min(MAX_BOX, card.box + 1);
    next.correctStreak = card.correctStreak + 1;
  } else {
    next.box = 1;
    next.correctStreak = 0;
    next.lapses = card.lapses + 1;
  }
  const days = BOX_INTERVALS_DAYS[next.box] ?? 1;
  // Missed items come back within the same session-ish window (10 min).
  next.due = correct ? now + days * DAY : now + 10 * 60_000;
  return next;
}

export function isDue(card: CardState, now = Date.now()): boolean {
  return card.seen > 0 && card.due <= now;
}

/** Strength 0..1 derived from box position — feeds mastery + weak-spot ranking. */
export function strength(card: CardState | undefined): number {
  if (!card || card.seen === 0) return 0;
  return (card.box - 1) / (MAX_BOX - 1);
}

/** Wrong-recently items first, then longest overdue. */
export function prioritize(cards: CardState[], now = Date.now()): CardState[] {
  return [...cards].sort((a, b) => {
    if (a.box !== b.box) return a.box - b.box;
    return a.due - b.due || (now % 1);
  });
}
