import { RANK_THRESHOLDS } from "@/config/learning";

export interface Rank {
  name: string;
  min: number;
}

export const RANKS: Rank[] = RANK_THRESHOLDS;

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
    nextMin: next ? next.min : null,
    progressToNext: next
      ? Math.min(1, (totalMastery - current.min) / (next.min - current.min))
      : 1,
  };
}
