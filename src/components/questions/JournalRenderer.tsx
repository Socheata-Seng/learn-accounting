import type { JournalQuestion } from "@/lib/types";
import type { JournalValue, QuestionRendererProps } from "./types";

export const emptyJournalValue: JournalValue = {
  debitAccount: "",
  debitAmount: "",
  creditAccount: "",
  creditAmount: "",
};

export function JournalRenderer({
  question,
  value,
  onChange,
  locked,
}: QuestionRendererProps<JournalQuestion, JournalValue>) {
  const row = (
    side: "debit" | "credit",
    accountKey: "debitAccount" | "creditAccount",
    amountKey: "debitAmount" | "creditAmount",
  ) => (
    <div className={side === "credit" ? "pl-6" : ""}>
      <div className="mb-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
        {side === "debit" ? "Debit (Dr)" : "Credit (Cr)"}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          disabled={locked}
          value={value[accountKey]}
          onChange={(e) => onChange({ ...value, [accountKey]: e.target.value })}
          className="flex-1 rounded-xl border-2 border-border bg-background px-3 py-2 text-base font-semibold outline-none focus:border-primary"
        >
          <option value="">Choose account…</option>
          {question.accounts.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
        <input
          inputMode="decimal"
          disabled={locked}
          placeholder="Amount"
          value={value[amountKey]}
          onChange={(e) => onChange({ ...value, [amountKey]: e.target.value })}
          className="w-full rounded-xl border-2 border-border bg-background px-3 py-2 text-base font-extrabold outline-none focus:border-primary sm:w-32"
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {question.scenario && (
        <p className="rounded-2xl bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
          {question.scenario}
        </p>
      )}
      <p className="text-lg font-bold">{question.prompt}</p>
      <div className="space-y-4 rounded-2xl border-2 border-border bg-card p-4">
        {row("debit", "debitAccount", "debitAmount")}
        {row("credit", "creditAccount", "creditAmount")}
      </div>
      {locked && (
        <div className="rounded-2xl bg-muted p-3 text-sm font-semibold">
          Correct entry: Dr {question.answer.debit.account} $
          {question.answer.debit.amount.toLocaleString()} / Cr{" "}
          {question.answer.credit.account} $
          {question.answer.credit.amount.toLocaleString()}
        </div>
      )}
    </div>
  );
}
