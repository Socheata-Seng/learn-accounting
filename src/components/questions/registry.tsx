import type { Question } from "@/lib/types";
import { McqRenderer } from "./McqRenderer";
import { JournalRenderer, emptyJournalValue } from "./JournalRenderer";
import { TAccountRenderer } from "./TAccountRenderer";
import { EquationRenderer } from "./EquationRenderer";
import type { JournalValue } from "./types";

/**
 * Add a new question type in three steps:
 *  1. Extend the Question union in src/lib/types.ts
 *  2. Write a renderer component in this folder
 *  3. Register it in the three switches below
 */

export function initialValue(q: Question): unknown {
  switch (q.type) {
    case "mcq":
    case "trialbalance":
    case "taccount":
      return null;
    case "equation":
      return "";
    case "journal":
      return { ...emptyJournalValue };
  }
}

export function hasAnswer(q: Question, value: unknown): boolean {
  switch (q.type) {
    case "mcq":
    case "trialbalance":
    case "taccount":
      return value !== null;
    case "equation":
      return String(value).trim() !== "";
    case "journal": {
      const v = value as JournalValue;
      return Boolean(v.debitAccount && v.creditAccount && v.debitAmount && v.creditAmount);
    }
  }
}

const num = (s: string) => Number(String(s).replace(/[$,\s]/g, ""));

export function checkAnswer(q: Question, value: unknown): boolean {
  switch (q.type) {
    case "mcq":
    case "trialbalance":
      return value === q.answer;
    case "taccount":
      return value === q.answer;
    case "equation":
      return num(value as string) === q.answer;
    case "journal": {
      const v = value as JournalValue;
      return (
        v.debitAccount === q.answer.debit.account &&
        num(v.debitAmount) === q.answer.debit.amount &&
        v.creditAccount === q.answer.credit.account &&
        num(v.creditAmount) === q.answer.credit.amount
      );
    }
  }
}

export function QuestionRenderer(props: {
  question: Question;
  value: unknown;
  onChange: (v: unknown) => void;
  locked: boolean;
}) {
  const { question, value, onChange, locked } = props;
  switch (question.type) {
    case "mcq":
    case "trialbalance":
      return (
        <McqRenderer
          question={question}
          value={value as number | null}
          onChange={onChange as (v: number | null) => void}
          locked={locked}
        />
      );
    case "taccount":
      return (
        <TAccountRenderer
          question={question}
          value={value as "debit" | "credit" | null}
          onChange={onChange as (v: "debit" | "credit" | null) => void}
          locked={locked}
        />
      );
    case "equation":
      return (
        <EquationRenderer
          question={question}
          value={value as string}
          onChange={onChange as (v: string) => void}
          locked={locked}
        />
      );
    case "journal":
      return (
        <JournalRenderer
          question={question}
          value={value as JournalValue}
          onChange={onChange as (v: JournalValue) => void}
          locked={locked}
        />
      );
  }
}
