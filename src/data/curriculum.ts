import type { Question, Skill } from "@/lib/types";
import { accountingEquation } from "./skills/accounting-equation";
import { debitCredit } from "./skills/debit-credit";
import { journalEntries } from "./skills/journal-entries";
import { tAccounts } from "./skills/t-accounts";
import { trialBalance } from "./skills/trial-balance";
import { adjustingEntries } from "./skills/adjusting-entries";
import { closingEntries } from "./skills/closing-entries";
import { incomeStatement } from "./skills/income-statement";
import { balanceSheet } from "./skills/balance-sheet";
import { cashFlow } from "./skills/cash-flow";
import { placeholderSkills } from "./skills/placeholders";

/** Ordered skill tree. Order defines unlock sequence. */
export const SKILLS: Skill[] = [
  accountingEquation,
  debitCredit,
  journalEntries,
  tAccounts,
  trialBalance,
  adjustingEntries,
  closingEntries,
  incomeStatement,
  balanceSheet,
  cashFlow,
  ...placeholderSkills,
];

export { LESSON_PASS_THRESHOLD as MASTERY_THRESHOLD } from "@/config/learning";

export function getSkill(id: string): Skill | undefined {
  return SKILLS.find((s) => s.id === id);
}

export const ALL_QUESTIONS: Record<string, { question: Question; skillId: string }> =
  Object.fromEntries(
    SKILLS.flatMap((s) => s.questions.map((q) => [q.id, { question: q, skillId: s.id }])),
  );
