import type { University } from './types';

export interface RankingEntry {
  key: 'the' | 'usnews' | 'csrankings' | 'qs';
  shortLabel: string;
  value: string;
}

export function formatQsRankValue(rank: number): string {
  if (rank >= 1401) return '#1401+';
  if (rank >= 1201) return '#1201+';
  if (rank >= 1001) return '#1001+';
  return `#${rank}`;
}

/**
 * Returns global ranking badges in strict priority order:
 * THE -> U.S. News -> CSRankings -> QS
 */
export function getOrderedRankings(uni: Pick<University, 'theRank' | 'usNewsRank' | 'csRank' | 'qsRank'>): RankingEntry[] {
  const list: RankingEntry[] = [];
  if (uni.theRank) {
    list.push({ key: 'the', shortLabel: 'THE', value: uni.theRank });
  }
  if (uni.usNewsRank) {
    list.push({ key: 'usnews', shortLabel: 'U.S. News', value: uni.usNewsRank });
  }
  if (uni.csRank) {
    list.push({ key: 'csrankings', shortLabel: 'CSRankings', value: uni.csRank });
  }
  list.push({ key: 'qs', shortLabel: 'QS', value: formatQsRankValue(uni.qsRank) });
  return list;
}
