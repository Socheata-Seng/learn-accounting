export type QuestionType =
  | "mcq"
  | "journal"
  | "taccount"
  | "equation"
  | "trialbalance";

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  concept: string;
  prompt: string;
  explanation: string;
}

export interface McqQuestion extends BaseQuestion {
  type: "mcq" | "trialbalance";
  options: string[];
  answer: number;
  scenario?: string;
}

export interface JournalLine {
  account: string;
  amount: number;
}

export interface JournalQuestion extends BaseQuestion {
  type: "journal";
  scenario?: string;
  accounts: string[];
  answer: { debit: JournalLine; credit: JournalLine };
}

export interface TAccountQuestion extends BaseQuestion {
  type: "taccount";
  account: string;
  amount: number;
  answer: "debit" | "credit";
}

export interface EquationQuestion extends BaseQuestion {
  type: "equation";
  given: { assets?: number; liabilities?: number; equity?: number };
  solveFor: "assets" | "liabilities" | "equity";
  answer: number;
}

export type Question =
  | McqQuestion
  | JournalQuestion
  | TAccountQuestion
  | EquationQuestion;

export interface Skill {
  id: string;
  title: string;
  blurb: string;
  icon: string;
  recap: string[];
  workedExample?: { title: string; body: string };
  questions: Question[];
  placeholder?: boolean;
}

export interface CardState {
  id: string;
  skillId: string;
  box: number; // 0 = unseen, 1..5 Leitner box
  due: number; // epoch ms
  correctStreak: number;
  lapses: number;
  seen: number;
}

export interface ProgressState {
  version: number;
  xp: number;
  hearts: number;
  heartsEnabled: boolean;
  heartsRefilledOn: string;
  streak: number;
  lastPracticeDay: string | null;
  cards: Record<string, CardState>;
  mistakes: string[];
  /** Best lesson score (0..1) per skill id. */
  bestScores: Record<string, number>;
}
