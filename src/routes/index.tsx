import { createFileRoute, Link } from "@tanstack/react-router";
import { SKILLS } from "@/data/curriculum";
import {
  dueQuestionIds,
  bestScore,
  skillMastery,
  skillStatus,
  totalMastery,
  useProgress,
} from "@/lib/progress";
import { rankFor } from "@/lib/ranks";
import { StatBar, ProgressBar } from "@/components/StatBar";
import { Mascot } from "@/components/Mascot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Streakbook — Learn accounting like a game" },
      {
        name: "description",
        content:
          "Master intro financial accounting with bite-size lessons, spaced repetition and daily streaks.",
      },
      { property: "og:title", content: "Streakbook — Learn accounting like a game" },
      {
        property: "og:description",
        content:
          "Debits, credits, journal entries and more — practiced daily with active recall.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const p = useProgress();
  const due = dueQuestionIds(p).length;
  const rank = rankFor(totalMastery(p));

  return (
    <div className="min-h-screen">
      <StatBar />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6">
        <section className="flex items-center gap-4 rounded-3xl border-2 border-border bg-card p-5">
          <Mascot mood="happy" />
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Rank
            </p>
            <p className="text-xl font-black">{rank.name}</p>
            <div className="mt-2">
              <ProgressBar value={rank.progressToNext} />
            </div>
            {rank.next && (
              <p className="mt-1 text-xs font-semibold text-muted-foreground">
                Next: {rank.next}
              </p>
            )}
          </div>
        </section>

        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            to="/review"
            className="btn-pop rounded-2xl bg-primary px-5 py-4 font-extrabold text-primary-foreground"
          >
            Daily Review
            <span className="ml-2 rounded-full bg-primary-foreground/20 px-2 py-0.5 text-sm">
              {due} due
            </span>
          </Link>
          <Link
            to="/dashboard"
            className="btn-pop rounded-2xl border-2 border-border bg-card px-5 py-4 font-extrabold hover:bg-muted"
          >
            Progress dashboard →
          </Link>
        </div>

        <section className="space-y-3">
          <h2 className="text-sm font-black uppercase tracking-wide text-muted-foreground">
            Financial accounting path
          </h2>
          {SKILLS.map((skill, i) => {
            const status = skillStatus(p, i);
            const mastery = skillMastery(p, skill.id);
            const locked = status === "locked" || skill.placeholder;
            const content = (
              <div
                className={[
                  "flex items-center gap-4 rounded-3xl border-2 p-4 transition-colors",
                  status === "mastered"
                    ? "border-success bg-success-soft"
                    : locked
                      ? "border-border bg-muted opacity-60"
                      : "border-border bg-card hover:bg-muted",
                ].join(" ")}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-background text-2xl">
                  {locked && skill.placeholder === undefined ? "🔒" : skill.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-black">
                    {i + 1}. {skill.title}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">{skill.blurb}</p>
                  <div className="mt-2">
                    <ProgressBar value={mastery} />
                  </div>
                  {!skill.placeholder && (
                    <p className="mt-1 text-xs font-semibold text-muted-foreground">
                      Strength {Math.round(mastery * 100)}% · Best score{" "}
                      {Math.round(bestScore(p, skill.id) * 100)}%
                    </p>
                  )}
                </div>
                <div className="shrink-0 text-xs font-black uppercase text-muted-foreground">
                  {skill.placeholder
                    ? "Soon"
                    : status === "locked"
                      ? "Locked"
                      : status === "mastered"
                        ? "Mastered"
                        : "Open"}
                </div>
              </div>
            );

            return locked ? (
              <div key={skill.id}>{content}</div>
            ) : (
              <Link key={skill.id} to="/learn/$skillId" params={{ skillId: skill.id }}>
                {content}
              </Link>
            );
          })}
        </section>
      </main>
    </div>
  );
}
