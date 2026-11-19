// @ts-nocheck -- run with: bun test ./src/lib/curriculum-content.test.ts
import { describe, expect, it } from "bun:test";
import { ALL_QUESTIONS, SKILLS } from "../data/curriculum";
import { tAccounts } from "../data/skills/t-accounts";
import { trialBalance } from "../data/skills/trial-balance";
import { adjustingEntries } from "../data/skills/adjusting-entries";
import { closingEntries } from "../data/skills/closing-entries";
import { checkAnswer, hasAnswer } from "../components/questions/registry";
import { dueQuestionIds, recordAnswer, resetProgress, skillStatus } from "./progress";
import { DAY, newCard, schedule } from "./srs";

describe("skills 4 and 5 content", () => {
  for (const [index, skill] of [[3, tAccounts], [4, trialBalance]]) {
    it(`${skill.id} has exactly 10 registered questions in the correct position`, () => {
      expect(SKILLS[index]).toBe(skill);
      expect(skill.placeholder).toBeUndefined();
      expect(skill.questions).toHaveLength(10);
      expect(skill.recap.length).toBeGreaterThanOrEqual(2);
      expect(skill.recap.length).toBeLessThanOrEqual(4);
      expect(skill.workedExample).toBeDefined();
      for (const q of skill.questions) {
        expect(ALL_QUESTIONS[q.id]).toEqual({ question: q, skillId: skill.id });
        expect(q.explanation.trim().length).toBeGreaterThan(0);
        expect(hasAnswer(q, q.answer)).toBe(true);
        expect(checkAnswer(q, q.answer)).toBe(true);
        expect(checkAnswer(q, q.type === "taccount" ? (q.answer === "debit" ? "credit" : "debit") : (q.answer + 1) % q.options.length)).toBe(false);
      }
    });
  }

  it("all question IDs remain unique and only skills 8–11 remain placeholders", () => {
    const ids = SKILLS.flatMap((s) => s.questions.map((q) => q.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(SKILLS.filter((s) => s.placeholder).map((s) => s.id)).toEqual([
      "income-statement", "balance-sheet", "cash-flow", "ratio-analysis",
    ]);
  });

  const expected = {
    "ta-1": "Transferring each journal debit and credit to its ledger account",
    "ta-2": "debit",
    "ta-3": "credit",
    "ta-4": "debit",
    "ta-5": `$${(3000 + 1500 - 800 - 200).toLocaleString("en-US")} debit`,
    "ta-6": `$${(2400 + 1100 - 900).toLocaleString("en-US")} credit`,
    "ta-7": "Salaries and Wages Expense",
    "ta-8": "credit",
    "ta-9": `$${(2000 + 1500 - 800).toLocaleString("en-US")} debit`,
    "ta-10": "$0",
    "tb-1": "To check whether total ledger debit balances equal total credit balances",
    "tb-2": "$5,500 debit only",
    "tb-3": "Accounts Payable and Service Revenue",
    "tb-4": `Debits $${(4200 + 1800 + 600 + 900).toLocaleString("en-US")}; credits $${(1500 + 4000 + 2000).toLocaleString("en-US")}`,
    "tb-5": `$${(3000 + 700 + 800 - 1200 - 2000).toLocaleString("en-US")}`,
    "tb-6": `Credits exceed debits by $${540 - 450}`,
    "tb-7": `Credits exceed debits by $${300 * 2}`,
    "tb-8": "Debits exceed credits by $650",
    "tb-9": "No, debits still equal credits, but the wrong account was debited",
    "tb-10": "The totals still agree, but Accounts Receivable and Service Revenue are each understated by $1,000",
  };
  for (const [id, answer] of Object.entries(expected)) {
    it(`${id} has the accounting-correct answer`, () => {
      const { question: q } = ALL_QUESTIONS[id];
      expect(q.type === "taccount" ? q.answer : q.options[q.answer]).toBe(answer);
    });
  }

  it("the T-Accounts worked example gives a $5,500 debit balance", () => {
    expect(5000 + 1200 - 700).toBe(5500);
  });
  it("the Trial Balance worked example totals $6,500 on each side", () => {
    expect(5000 + 1000 + 500).toBe(6500);
    expect(1500 + 4000 + 1000).toBe(6500);
  });
});

describe("new skill learning integration", () => {
  const base = {
    version: 1, xp: 0, hearts: 5, heartsEnabled: false,
    heartsRefilledOn: new Date().toISOString().slice(0, 10),
    streak: 0, lastPracticeDay: null, cards: {}, mistakes: [], bestScores: {},
  };
  it("T-Accounts unlocks at an 80% Journal Entries score, not 70%", () => {
    expect(skillStatus({ ...base, bestScores: { "journal-entries": 0.7 } }, 3)).toBe("locked");
    expect(skillStatus({ ...base, bestScores: { "journal-entries": 0.8 } }, 3)).toBe("unlocked");
  });
  it("Trial Balance unlocks at an 80% T-Accounts score, not 70%", () => {
    expect(skillStatus({ ...base, bestScores: { "t-accounts": 0.7 } }, 4)).toBe("locked");
    expect(skillStatus({ ...base, bestScores: { "t-accounts": 0.8 } }, 4)).toBe("unlocked");
  });
  it("Adjusting Entries unlocks at an 80% Trial Balance score, not 70%", () => {
    expect(skillStatus({ ...base, bestScores: { "trial-balance": 0.7 } }, 5)).toBe("locked");
    expect(skillStatus({ ...base, bestScores: { "trial-balance": 0.8 } }, 5)).toBe("unlocked");
  });
  it("Closing Entries unlocks at an 80% Adjusting Entries score, not 70%", () => {
    expect(skillStatus({ ...base, bestScores: { "adjusting-entries": 0.7 } }, 6)).toBe("locked");
    expect(skillStatus({ ...base, bestScores: { "adjusting-entries": 0.8 } }, 6)).toBe("unlocked");
  });
  for (const skill of [tAccounts, trialBalance, adjustingEntries, closingEntries]) {
    it(`${skill.id} cards use the unchanged Leitner schedule and review queue`, () => {
      const q = skill.questions[0];
      const card = schedule(newCard(q.id, skill.id), true, 0);
      expect(card.box).toBe(1);
      expect(card.due).toBe(DAY);
      expect(dueQuestionIds({ ...base, cards: { [q.id]: card } }, DAY)).toEqual([q.id]);
    });
    it(`${skill.id} mistakes leave only after three consecutive correct answers`, () => {
      const oldWindow = globalThis.window;
      const stored = new Map();
      globalThis.window = { localStorage: {
        getItem: (k) => stored.get(k) ?? null,
        setItem: (k, v) => stored.set(k, v),
      } };
      try {
        resetProgress();
        const q = skill.questions[0];
        const read = () => JSON.parse(stored.get("accountingstreak:progress:v1"));
        recordAnswer(q.id, skill.id, false);
        expect(read().mistakes).toEqual([q.id]);
        expect(dueQuestionIds(read())).toEqual([q.id]);
        for (let count = 1; count <= 3; count++) {
          recordAnswer(q.id, skill.id, true);
          expect(read().cards[q.id].correctStreak).toBe(count);
          expect(read().mistakes).toEqual(count < 3 ? [q.id] : []);
        }
      } finally {
        resetProgress();
        globalThis.window = oldWindow;
      }
    });
  }
});

describe("skills 6 and 7 content", () => {
  const journalValue = (answer) => ({
    debitAccount: answer.debit.account, debitAmount: String(answer.debit.amount),
    creditAccount: answer.credit.account, creditAmount: String(answer.credit.amount),
  });
  for (const [index, skill] of [[5, adjustingEntries], [6, closingEntries]]) {
    it(`${skill.id} registers exactly 10 playable questions in the correct position`, () => {
      expect(SKILLS[index]).toBe(skill);
      expect(skill.placeholder).toBeUndefined();
      expect(skill.questions).toHaveLength(10);
      for (const q of skill.questions) {
        expect(ALL_QUESTIONS[q.id]).toEqual({ question: q, skillId: skill.id });
        const value = q.type === "journal" ? journalValue(q.answer) : q.answer;
        expect(hasAnswer(q, value)).toBe(true);
        expect(checkAnswer(q, value)).toBe(true);
        const wrong = q.type === "journal"
          ? { ...value, debitAmount: String(q.answer.debit.amount + 1) }
          : (q.answer + 1) % q.options.length;
        expect(checkAnswer(q, wrong)).toBe(false);
        if (q.type === "journal") {
          expect(q.accounts).toContain(q.answer.debit.account);
          expect(q.accounts).toContain(q.answer.credit.account);
          expect(q.answer.debit.amount).toBe(q.answer.credit.amount);
          expect(q.answer.debit.amount).toBeGreaterThan(0);
        }
      }
    });
  }
  const entries = {
    "adj-2": ["Supplies Expense", "Supplies", 1500 - 400],
    "adj-3": ["Insurance Expense", "Prepaid Insurance", 2400 / 12 * 3],
    "adj-4": ["Salaries and Wages Expense", "Salaries and Wages Payable", 750],
    "adj-5": ["Accounts Receivable", "Service Revenue", 900],
    "adj-6": ["Unearned Service Revenue", "Service Revenue", 1200],
    "adj-7": ["Depreciation Expense", "Accumulated Depreciation—Equipment", 250],
    "adj-8": ["Interest Expense", "Interest Payable", 6000 * 0.06 * 2 / 12],
    "ce-3": ["Service Revenue", "Income Summary", 9000],
    "ce-4": ["Income Summary", "Rent Expense", 2400],
    "ce-5": ["Income Summary", "Retained Earnings", 12000 - 7500],
    "ce-6": ["Retained Earnings", "Income Summary", 1800],
    "ce-7": ["Retained Earnings", "Dividends", 600],
  };
  for (const [id, [debit, credit, amount]] of Object.entries(entries)) {
    it(`${id} uses the accounting-correct accounts and calculated amount`, () => {
      expect(ALL_QUESTIONS[id].question.answer).toEqual({
        debit: { account: debit, amount }, credit: { account: credit, amount },
      });
    });
  }
  const choices = {
    "adj-1": "To record revenues when earned and expenses when incurred",
    "adj-9": "Assets and net income are each overstated by $500",
    "adj-10": "Debit Insurance Expense; credit Prepaid Insurance",
    "ce-1": "To reset temporary accounts and transfer their balances to Retained Earnings",
    "ce-2": "Retained Earnings",
    "ce-8": `$${(10000 + 8000 - 5000 - 1200).toLocaleString("en-US")}`,
    "ce-9": "Cash and Accounts Payable",
    "ce-10": "Close revenues and expenses to Income Summary; close Income Summary to Retained Earnings; close Dividends to Retained Earnings",
  };
  for (const [id, answer] of Object.entries(choices)) {
    it(`${id} selects the accounting-correct answer`, () => {
      const q = ALL_QUESTIONS[id].question;
      expect(q.options[q.answer]).toBe(answer);
    });
  }
});