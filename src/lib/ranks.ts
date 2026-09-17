export interface Rank {
  name: string;
  min: number;
}

export const RANKS: Rank[] = [
  { name: "Bookkeeper", min: 0 },
  { name: "Junior Accountant", min: 0.15 },
  { name: "Senior Accountant", min: 0.35 },
  { name: "Controller", min: 0.6 },
  { name: "CFO", min: 0.85 },
];

export function rankFor(totalMastery: number) {
  let idx = 0;
  RANKS.forEach((r, i) => {
    if (totalMastery >= r.min) idx = i;
  });
  const current = RANKS[idx] as Rank;
  const next = RANKS[idx + 1] as Rank | undefined;

  return {
    name: current.name,
    next: next ? next.name : null,
    progressToNext: next
      ? Math.min(1, (totalMastery - current.min) / (next.min - current.min))
      : 1,
  };
}
