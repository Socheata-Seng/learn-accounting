import { createFileRoute, Link } from "@tanstack/react-router";
import { SKILLS } from "@/data/curriculum";
import {
  dueQuestionIds,
  resetProgress,
  skillMastery,
  toggleHearts,
  totalMastery,
  useProgress,
} from "@/lib/progress";
import { rankFor } from "@/lib/ranks";
import { playSound } from "@/lib/sounds";
import { ProgressBar, StatBar } from "@/components/StatBar";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Your Progress — Streakbook" },
      {
        name: "description",
        content: "Streak, XP, rank, weak spots and everything due for review today.",
      },
      { property: "og:title", content: "Your Progress — Streakbook" },
      {
        property: "og:description",
        content: "Streak, XP, rank, weak spots and everything due for review today.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const p = useProgress();
  const mastery = totalMastery(p);
  const rank = rankFor(mastery);
  const due = dueQuestionIds(p).length;
  const rows = SKILLS.filter((s) => s.questions.length > 0).map((s) => ({
    skill: s,
    mastery: skillMastery(p, s.id),
  }));
  const weak = [...rows].sort((a, b) => a.mastery - b.mastery).slice(0, 3);

  return (
    <div className="min-h-screen">
      <StatBar />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6">
        <h1 className="text-2xl font-black">Your progress</h1>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Tile label="Total mastery" value={`${Math.round(mastery * 100)}%`} />
          <Tile label="Day streak" value={`${p.streak}🔥`} />
          <Tile label="Due today" value={String(due)} />
          <Tile label="Mistake deck" value={String(p.mistakes.length)} />
        </div>

        <section className="rounded-3xl border-2 border-border bg-card p-5">
          <p className="text-xs font-black uppercase tracking-wide text-muted-foreground">
            Rank
          </p>
          <p className="text-xl font-black">{rank.name}</p>
          <div className="mt-2">
            <ProgressBar value={rank.progressToNext} />
          </div>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">
            {rank.next && rank.nextMin !== null
              ? `${Math.round(rank.progressToNext * 100)}% of the way to ${rank.next} (needs ${Math.round(rank.nextMin * 100)}% total mastery)`
              : "Top rank reached!"}
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border-2 border-border bg-card p-5">
          <h2 className="font-black">Weak spots (3 weakest skills)</h2>
          {weak.length === 0 && (
            <p className="text-sm text-muted-foreground">Start a lesson to see your weak spots.</p>
          )}
          {weak.map(({ skill, mastery: m }) => (
            <Link
              key={skill.id}
              to="/learn/$skillId"
              params={{ skillId: skill.id }}
              className="block rounded-2xl border-2 border-border p-3 hover:bg-muted"
            >
              <div className="flex items-center justify-between font-bold">
                <span>
                  {skill.icon} {skill.title}
                </span>
                <span className="text-sm text-muted-foreground">{Math.round(m * 100)}%</span>
              </div>
              <div className="mt-2">
                <ProgressBar value={m} />
              </div>
            </Link>
          ))}
        </section>

        <section className="space-y-3 rounded-3xl border-2 border-border bg-card p-5">
          <h2 className="font-black">Settings</h2>
          <button
            onClick={toggleHearts}
            className="btn-pop w-full rounded-2xl border-2 border-border px-4 py-3 text-left font-bold hover:bg-muted"
          >
            Hearts (lives): {p.heartsEnabled ? "On" : "Off"}
          </button>
          <button
            onClick={() => playSound("correct")}
            className="btn-pop w-full rounded-2xl border-2 border-border px-4 py-3 text-left font-bold hover:bg-muted"
          >
            Play test sound
          </button>
          <button
            onClick={() => {
              if (confirm("Reset all progress?")) resetProgress();
            }}
            className="btn-pop w-full rounded-2xl border-2 border-destructive px-4 py-3 text-left font-bold text-destructive hover:bg-wrong-soft"
          >
            Reset progress
          </button>
        </section>
      </main>
    </div>
  );
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-4 text-center">
      <p className="text-2xl font-black">{value}</p>
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</p>
    </div>
  );
}
