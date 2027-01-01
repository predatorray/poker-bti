// The raise-first-in chart from the starting hands guide, as rules instead of a
// 169-cell table, so the percentages shown beside it always match the colours.

export const RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];

/** Where a hand becomes a raise. Each seat also plays everything from the earlier ones. */
export type Tier = 'early' | 'cutoff' | 'button';

/** Lowest kicker to raise with for each high card, per tier. */
const SUITED: Record<Tier, Record<string, string>> = {
  early: { A: 'T', K: 'T', Q: 'T', J: 'T', T: '9' },
  cutoff: { A: '2', K: '9', Q: '9', J: '9', T: '9', '9': '8', '8': '7', '7': '6' },
  button: { A: '2', K: '5', Q: '8', J: '8', T: '8', '9': '7', '8': '6', '7': '5', '6': '5', '5': '4' },
};
const OFFSUIT: Record<Tier, Record<string, string>> = {
  early: { A: 'J', K: 'Q' },
  cutoff: { A: 'T', K: 'J', Q: 'J' },
  button: { A: '2', K: '9', Q: 'T', J: 'T', T: '9' },
};
const LOWEST_PAIR: Record<Tier, string> = { early: '5', cutoff: '2', button: '2' };

const strength = (rank: string) => RANKS.length - RANKS.indexOf(rank);

/** `high` must not rank below `low`. Undefined means fold. */
export function tierOf(high: string, low: string, suited: boolean): Tier | undefined {
  // A wheel ace, which can make a straight: worth a raise from any seat.
  if (suited && high === 'A' && low === '5') return 'early';
  return (['early', 'cutoff', 'button'] as const).find((tier) => {
    const lowest = high === low ? LOWEST_PAIR[tier] : (suited ? SUITED : OFFSUIT)[tier][high];
    return lowest !== undefined && strength(low) >= strength(lowest);
  });
}

/** Share of all 1,326 starting hands that a seat raises with. */
export function shareOfHands(seat: Tier): number {
  const tiers: Tier[] = ['early', 'cutoff', 'button'];
  let combos = 0;
  RANKS.forEach((high, i) =>
    RANKS.slice(i).forEach((low) => {
      const plays = (suited: boolean) => {
        const tier = tierOf(high, low, suited);
        return tier !== undefined && tiers.indexOf(tier) <= tiers.indexOf(seat);
      };
      if (high === low) combos += plays(false) ? 6 : 0;
      else combos += (plays(true) ? 4 : 0) + (plays(false) ? 12 : 0);
    }),
  );
  return combos / 1326;
}
