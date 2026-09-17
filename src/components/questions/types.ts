import type { Question } from "@/lib/types";

export interface QuestionRendererProps<Q extends Question = Question, V = unknown> {
  question: Q;
  value: V;
  onChange: (value: V) => void;
  locked: boolean;
}

export type JournalValue = {
  debitAccount: string;
  debitAmount: string;
  creditAccount: string;
  creditAmount: string;
};
