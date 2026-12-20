export interface Rank {
  title: string;
  minKarma: number;
}

const RANKS: Rank[] = [
  { title: 'New', minKarma: 0 },
  { title: 'Member', minKarma: 25 },
  { title: 'Regular', minKarma: 100 },
  { title: 'Trusted', minKarma: 250 },
  { title: 'Established', minKarma: 500 },
  { title: 'Distinguished', minKarma: 1000 },
];

export function getRankFromKarma(karma: number): string {
  let rank = RANKS[0].title;
  for (const tier of RANKS) {
    if (karma >= tier.minKarma) {
      rank = tier.title;
    }
  }
  return rank;
}

export function getNextRank(karma: number): Rank | null {
  for (const tier of RANKS) {
    if (karma < tier.minKarma) {
      return tier;
    }
  }
  return null;
}
