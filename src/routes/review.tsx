import { createFileRoute } from "@tanstack/react-router";
import { ALL_QUESTIONS } from "@/data/curriculum";
import { dueQuestionIds, useProgress } from "@/lib/progress";
import { LessonSession } from "@/components/LessonSession";

export const Route = createFileRoute("/review")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Daily Review — Streakbook" },
      {
        name: "description",
        content: "Spaced-repetition review of the accounting concepts you're about to forget.",
      },
      { property: "og:title", content: "Daily Review — Streakbook" },
      {
        property: "og:description",
        content: "Spaced-repetition review of the accounting concepts you're about to forget.",
      },
    ],
  }),
  component: ReviewPage,
});

function ReviewPage() {
  const p = useProgress();
  const ids = dueQuestionIds(p).slice(0, 20);
  const items = ids.map((id) => ALL_QUESTIONS[id]).filter(Boolean) as Array<
    NonNullable<(typeof ALL_QUESTIONS)[string]>
  >;

  return (
    <LessonSession
      title="Daily Review"
      questions={items.map((i) => i.question)}
      skillIdFor={(q) => ALL_QUESTIONS[q.id]?.skillId ?? ""}
      emptyMessage="Nothing due right now — finish a lesson and items will come back for review."
    />
  );
}
