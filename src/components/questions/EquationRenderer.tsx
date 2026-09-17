import type { EquationQuestion } from "@/lib/types";
import type { QuestionRendererProps } from "./types";

const money = (n?: number) => (n === undefined ? "?" : `$${n.toLocaleString()}`);

export function EquationRenderer({
  question,
  value,
  onChange,
  locked,
}: QuestionRendererProps<EquationQuestion, string>) {
  const parts: Array<{ key: "assets" | "liabilities" | "equity"; label: string }> = [
    { key: "assets", label: "Assets" },
    { key: "liabilities", label: "Liabilities" },
    { key: "equity", label: "Equity" },
  ];

  return (
    <div className="space-y-4">
      <p className="text-lg font-bold">{question.prompt}</p>
      <div className="flex flex-wrap items-end justify-center gap-3 rounded-2xl border-2 border-border bg-card p-5">
        {parts.map((p, i) => (
          <div key={p.key} className="flex items-end gap-3">
            {i > 0 && (
              <span className="pb-3 text-2xl font-extrabold text-muted-foreground">
                {i === 1 ? "=" : "+"}
              </span>
            )}
            <div className="text-center">
              <div className="mb-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                {p.label}
              </div>
              {question.solveFor === p.key ? (
                <input
                  inputMode="decimal"
                  disabled={locked}
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder="0"
                  className="w-32 rounded-xl border-2 border-primary bg-background px-3 py-2 text-center text-lg font-extrabold outline-none focus:ring-2 focus:ring-ring"
                />
              ) : (
                <div className="w-32 rounded-xl bg-muted px-3 py-2 text-lg font-extrabold">
                  {money(question.given[p.key])}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {locked && (
        <p className="text-center text-sm font-semibold text-muted-foreground">
          Correct amount: ${question.answer.toLocaleString()}
        </p>
      )}
    </div>
  );
}
