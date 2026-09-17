import { useSyncExternalStore } from "react";
import { ALL_QUESTIONS, MASTERY_THRESHOLD, SKILLS } from "@/data/curriculum";
import { isDue, newCard, schedule, strength } from "./srs";
import type { ProgressState } from "./types";

const KEY = "accountingstreak:progress:v1";
const MAX_HEARTS = 5;

export const XP_PER_CORRECT = 10;

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function defaultState(): ProgressState {
  return {
    version: 1,
    xp: 0,
    hearts: MAX_HEARTS,
    heartsEnabled: true,
    heartsRefilledOn: today(),
    streak: 0,
    lastPracticeDay: null,
    cards: {},
    mistakes: [],
  };
}

const SERVER_SNAPSHOT = defaultState();
let state: ProgressState | null = null;
const listeners = new Set<() => void>();

function load(): ProgressState {
  if (state) return state;
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(KEY);
    state = raw ? { ...defaultState(), ...(JSON.parse(raw) as ProgressState) } : defaultState();
  } catch {
    state = defaultState();
  }
  if (state.heartsRefilledOn !== today()) {
    state = { ...state, hearts: MAX_HEARTS, heartsRefilledOn: today() };
  }
  return state;
}

function set(updater: (prev: ProgressState) => ProgressState) {
  const next = updater(load());
  state = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, load, () => SERVER_SNAPSHOT);
}

/* ---------------- actions ---------------- */

export function recordAnswer(questionId: string, skillId: string, correct: boolean) {
  set((prev) => {
    const card = prev.cards[questionId] ?? newCard(questionId, skillId);
    const cards = { ...prev.cards, [questionId]: schedule(card, correct) };

    let mistakes = prev.mistakes;
    if (!correct) {
      mistakes = mistakes.includes(questionId) ? mistakes : [...mistakes, questionId];
    } else if (mistakes.includes(questionId) && (cards[questionId]?.correctStreak ?? 0) >= 2) {
      // Leaves the mistake deck only after 2 correct answers in a row.
      mistakes = mistakes.filter((id) => id !== questionId);
    }

    const day = today();
    let streak = prev.streak;
    if (prev.lastPracticeDay !== day) {
      const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
      streak = prev.lastPracticeDay === yesterday ? prev.streak + 1 : 1;
    }

    return {
      ...prev,
      cards,
      mistakes,
      streak,
      lastPracticeDay: day,
      xp: prev.xp + (correct ? XP_PER_CORRECT : 0),
      hearts:
        !correct && prev.heartsEnabled ? Math.max(0, prev.hearts - 1) : prev.hearts,
    };
  });
}

export function toggleHearts() {
  set((prev) => ({ ...prev, heartsEnabled: !prev.heartsEnabled, hearts: MAX_HEARTS }));
}

export function refillHearts() {
  set((prev) => ({ ...prev, hearts: MAX_HEARTS }));
}

export function resetProgress() {
  set(() => defaultState());
}

/* ---------------- selectors ---------------- */

export function skillMastery(p: ProgressState, skillId: string): number {
  const skill = SKILLS.find((s) => s.id === skillId);
  if (!skill || skill.questions.length === 0) return 0;
  const total = skill.questions.reduce((sum, q) => sum + strength(p.cards[q.id]), 0);
  return total / skill.questions.length;
}

export type SkillStatus = "locked" | "unlocked" | "mastered";

export function skillStatus(p: ProgressState, index: number): SkillStatus {
  const skill = SKILLS[index];
  if (!skill) return "locked";
  if (index === 0) {
    return skillMastery(p, skill.id) >= MASTERY_THRESHOLD ? "mastered" : "unlocked";
  }
  const prev = SKILLS[index - 1];
  const prevMastery = prev ? skillMastery(p, prev.id) : 0;
  if (prevMastery < MASTERY_THRESHOLD) return "locked";
  return skillMastery(p, skill.id) >= MASTERY_THRESHOLD ? "mastered" : "unlocked";
}

export function totalMastery(p: ProgressState): number {
  const playable = SKILLS.filter((s) => s.questions.length > 0);
  if (!playable.length) return 0;
  return (
    playable.reduce((sum, s) => sum + skillMastery(p, s.id), 0) / SKILLS.length
  );
}

export function dueQuestionIds(p: ProgressState, now = Date.now()): string[] {
  const due = Object.values(p.cards)
    .filter((c) => isDue(c, now) && ALL_QUESTIONS[c.id])
    .sort((a, b) => a.box - b.box || a.due - b.due)
    .map((c) => c.id);
  const mistakesFirst = p.mistakes.filter((id) => ALL_QUESTIONS[id]);
  return Array.from(new Set([...mistakesFirst, ...due]));
}

export function weakSpots(p: ProgressState, limit = 3) {
  return SKILLS.filter((s) => s.questions.length > 0)
    .map((s) => ({ skill: s, mastery: skillMastery(p, s.id) }))
    .filter((x) => x.mastery < MASTERY_THRESHOLD)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, limit);
}
