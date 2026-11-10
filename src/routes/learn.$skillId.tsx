import { useState } from "react";
import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { getSkill } from "@/data/curriculum";
import { recordLessonResult } from "@/lib/progress";
import { LessonSession } from "@/components/LessonSession";
import { Mascot } from "@/components/Mascot";

export const Route = createFileRoute("/learn/$skillId")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Lesson — Streakbook" },
      { name: "description", content: "A short concept recap followed by practice questions." },
      { property: "og:title", content: "Lesson — Streakbook" },
      {
        property: "og:description",
        content: "A short concept recap followed by practice questions.",
      },
    ],
  }),
  component: LessonPage,
});

function LessonPage() {
  const { skillId } = useParams({ from: "/learn/$skillId" });
  const skill = getSkill(skillId);
  const [started, setStarted] = useState(false);

  if (!skill) {
    return (
      <main className="mx-auto max-w-2xl p-8 text-center">
        <p className="font-bold">That skill doesn&apos;t exist.</p>
        <Link to="/" className="underline">
          Back
        </Link>
      </main>
    );
  }

  if (!started) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <Link to="/" className="text-sm font-bold text-muted-foreground underline">
          ← Skill tree
        </Link>
        <div className="mt-4 space-y-5 rounded-3xl border-2 border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{skill.icon}</span>
            <div>
              <h1 className="text-2xl font-black">{skill.title}</h1>
              <p className="text-sm text-muted-foreground">{skill.blurb}</p>
            </div>
          </div>
          <div className="space-y-2">
            {skill.recap.map((line) => (
              <p key={line} className="text-base leading-relaxed">
                {line}
              </p>
            ))}
          </div>
          {skill.workedExample && (
            <div className="rounded-2xl border-2 border-accent bg-accent/40 p-4">
              <p className="mb-1 text-xs font-black uppercase tracking-wide text-accent-foreground">
                {skill.workedExample.title}
              </p>
              <p className="text-sm leading-relaxed">{skill.workedExample.body}</p>
            </div>
          )}
          <div className="flex items-center gap-3">
            <Mascot />
            <button
              onClick={() => setStarted(true)}
              disabled={skill.questions.length === 0}
              className="btn-pop flex-1 rounded-2xl bg-primary px-6 py-3 text-lg font-extrabold text-primary-foreground disabled:opacity-40"
            >
              {skill.questions.length === 0
                ? "Content coming soon"
                : `Start ${skill.questions.length} questions`}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <LessonSession
      title={skill.title}
      questions={skill.questions}
      skillIdFor={() => skill.id}
      onComplete={(c, t) => recordLessonResult(skill.id, c, t)}
      emptyMessage="This skill has no questions yet."
    />
  );
}
