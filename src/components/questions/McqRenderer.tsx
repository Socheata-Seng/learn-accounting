import type { McqQuestion } from "@/lib/types";
import type { QuestionRendererProps } from "./types";

export function McqRenderer({
  question,
  value,
  onChange,
  locked,
}: QuestionRendererProps<McqQuestion, number | null>) {
  return (
    <div className="space-y-3">
      {question.scenario && (
        <p className="rounded-2xl bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
          {question.scenario}
        </p>
      )}
      <p className="text-lg font-bold">{question.prompt}</p>
      <div className="grid gap-3">
        {question.options.map((opt, i) => {
          const selected = value === i;
          const reveal = locked && i === question.answer;
          const wrong = locked && selected && i !== question.answer;
          return (
            <button
              key={opt}
              type="button"
              disabled={locked}
              onClick={() => onChange(i)}
              className={[
                "btn-pop rounded-2xl border-2 bg-card px-4 py-3 text-left text-base font-semibold",
                reveal
                  ? "border-success bg-success-soft text-success"
                  : wrong
                    ? "border-wrong bg-wrong-soft text-destructive"
                    : selected
                      ? "border-primary bg-secondary text-secondary-foreground"
                      : "border-border hover:bg-muted",
              ].join(" ")}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
