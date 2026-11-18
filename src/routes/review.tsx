import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ALL_QUESTIONS } from "@/data/curriculum";
import { dueQuestionIds, getProgress } from "@/lib/progress";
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
  // Snapshot the due list once per session (after hydration) so answering a
  // question doesn't reshuffle, skip or duplicate the remaining questions.
  const [ids, setIds] = useState<string[] | null>(null);
  useEffect(() => {
    setIds(dueQuestionIds(getProgress()).slice(0, 20));
  }, []);

  if (ids === null) {
    return <main className="mx-auto max-w-2xl px-4 pt-6 text-sm font-bold text-muted-foreground">Loading review…</main>;
  }

  const questions = ids.map((id) => ALL_QUESTIONS[id]?.question).filter((q) => q !== undefined);

  return (
    <LessonSession
      key={ids.join("|")}
      title="Daily Review"
      questions={questions}
      skillIdFor={(q) => ALL_QUESTIONS[q.id]?.skillId ?? ""}
      emptyMessage="Nothing due right now — finish a lesson and items will come back for review."
    />
  );
}
