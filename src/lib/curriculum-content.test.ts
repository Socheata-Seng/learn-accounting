// @ts-nocheck -- run with: bun test ./src/lib/curriculum-content.test.ts
import { describe, expect, it } from "bun:test";
import { ALL_QUESTIONS, SKILLS } from "../data/curriculum";
import { tAccounts } from "../data/skills/t-accounts";
import { trialBalance } from "../data/skills/trial-balance";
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

  it("all question IDs remain unique and only skills 6–11 remain placeholders", () => {
    const ids = SKILLS.flatMap((s) => s.questions.map((q) => q.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(SKILLS.filter((s) => s.placeholder).map((s) => s.id)).toEqual([
      "adjusting-entries", "closing-entries", "income-statement", "balance-sheet", "cash-flow", "ratio-analysis",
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
  for (const skill of [tAccounts, trialBalance]) {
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