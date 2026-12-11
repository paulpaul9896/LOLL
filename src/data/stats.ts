export const STATS_META = {
  rank: 'Legend',
  filterRank: '4',
  source: 'wrstats.online',
  updatedAt: '2026-12-11',
  updatedLabel: '2026-12-11',
  championCount: 0,
} as const;

export const LIVE_STATS: Record<string, { wr: number; pr: number; br: number }> = {};
