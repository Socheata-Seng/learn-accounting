import type { TAccountQuestion } from "@/lib/types";
import type { QuestionRendererProps } from "./types";

const money = (n: number) => `$${n.toLocaleString()}`;

export function TAccountRenderer({
  question,
  value,
  onChange,
  locked,
}: QuestionRendererProps<TAccountQuestion, "debit" | "credit" | null>) {
  const sides: Array<"debit" | "credit"> = ["debit", "credit"];
  return (
    <div className="space-y-4">
      <p className="text-lg font-bold">{question.prompt}</p>
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border-2 border-border bg-card">
        <div className="border-b-2 border-border bg-muted py-2 text-center text-sm font-extrabold uppercase tracking-wide">
          {question.account}
        </div>
        <div className="grid grid-cols-2">
          {sides.map((side) => {
            const selected = value === side;
            const reveal = locked && side === question.answer;
            const wrong = locked && selected && side !== question.answer;
            return (
              <button
                key={side}
                type="button"
                disabled={locked}
                onClick={() => onChange(side)}
                className={[
                  "flex min-h-28 flex-col items-center justify-center gap-1 border-border p-4 text-sm font-bold transition-colors",
                  side === "debit" ? "border-r-2" : "",
                  reveal
                    ? "bg-success-soft text-success"
                    : wrong
                      ? "bg-wrong-soft text-destructive"
                      : selected
                        ? "bg-secondary"
                        : "hover:bg-muted",
                ].join(" ")}
              >
                <span className="uppercase tracking-wide text-muted-foreground">
                  {side === "debit" ? "Debit (Dr)" : "Credit (Cr)"}
                </span>
                {(selected || reveal) && (
                  <span className="animate-pop-in text-xl font-extrabold">
                    {money(question.amount)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <p className="text-center text-sm text-muted-foreground">
        Tap the side where {money(question.amount)} belongs.
      </p>
    </div>
  );
}
