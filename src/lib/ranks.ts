export const RANKS = [
  { name: "Bookkeeper", min: 0 },
  { name: "Junior Accountant", min: 0.15 },
  { name: "Senior Accountant", min: 0.35 },
  { name: "Controller", min: 0.6 },
  { name: "CFO", min: 0.85 },
] as const;

export function rankFor(totalMastery: number) {
  let current = RANKS[0];
  for (const r of RANKS) if (totalMastery >= r.min) current = r;
  const idx = RANKS.indexOf(current as (typeof RANKS)[number]);
  const next = RANKS[idx + 1];
  return {
    name: current.name,
    next: next?.name ?? null,
    progressToNext: next
      ? Math.min(1, (totalMastery - current.min) / (next.min - current.min))
      : 1,
  };
}
