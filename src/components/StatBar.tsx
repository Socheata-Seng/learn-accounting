import { Link } from "@tanstack/react-router";
import { useProgress } from "@/lib/progress";
import { SoundToggle } from "./SoundToggle";

export function StatBar() {
  const p = useProgress();
  return (
    <header className="sticky top-0 z-20 border-b-2 border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
        <Link to="/" className="mr-auto text-lg font-black tracking-tight">
          Streak<span className="text-primary">book</span>
        </Link>
        <Stat icon="🔥" value={p.streak} label="streak" tone="text-streak" />
        <Stat icon="⭐" value={p.xp} label="xp" tone="text-gold" />
        {p.heartsEnabled && (
          <Stat icon="❤️" value={p.hearts} label="hearts" tone="text-destructive" />
        )}
        <SoundToggle />
      </div>
    </header>
  );
}

function Stat({
  icon,
  value,
  label,
  tone,
}: {
  icon: string;
  value: number;
  label: string;
  tone: string;
}) {
  return (
    <div className={`flex items-center gap-1 text-sm font-extrabold ${tone}`} title={label}>
      <span aria-hidden>{icon}</span>
      <span>{value}</span>
    </div>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-4 w-full overflow-hidden rounded-full bg-muted">
      <div
        className="h-full rounded-full bg-primary transition-all duration-500"
        style={{ width: `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%` }}
      />
    </div>
  );
}
