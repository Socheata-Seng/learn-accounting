/** Central, easy-to-tweak learning rules for Streakbook. */

/** Best-attempt lesson score needed to master a skill and unlock the next one. */
export const LESSON_PASS_THRESHOLD = 0.8;

/** Leitner review intervals in days, indexed by box (index 0 unused). */
export const BOX_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30];
export const MAX_BOX = 5;

/** Days until a wrongly answered question is due again (it returns to Box 1). */
export const WRONG_ANSWER_DELAY_DAYS = 1;

/** Question strength per box (index 0 = unseen). */
export const BOX_STRENGTH = [0, 0.2, 0.4, 0.6, 0.8, 1];

/** Correct answers in a row needed to leave the mistake deck. */
export const MISTAKE_EXIT_STREAK = 3;

/** Rank thresholds by total mastery (0..1). */
export const RANK_THRESHOLDS = [
  { name: "Bookkeeper", min: 0 },
  { name: "Junior Accountant", min: 0.15 },
  { name: "Senior Accountant", min: 0.4 },
  { name: "Controller", min: 0.7 },
  { name: "CFO", min: 0.95 },
];
