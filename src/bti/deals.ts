import { SuitKey } from './families';

export interface Card {
  rank: string;
  suit: SuitKey;
}

const card = (s: string): Card => ({
  rank: s.slice(0, -1),
  suit: ({ s: 'spade', h: 'heart', d: 'diamond', c: 'club' } as const)[s.slice(-1) as 's' | 'h' | 'd' | 'c'],
});

// The two hole cards each question is dealt, in question order. Decoration only: the
// cards say nothing about the answers. All 24 come from one deck, so none repeats.
export const DEALS: [Card, Card][] = [
  'As Kh', 'Qd Jc', '9h 9s', '10c 8d', 'Kd Qs', '7h 6h',
  'Ac 5d', 'Js 10h', '8c 4s', 'Kc 2d', '6s 3c', 'Ah Ad',
].map((hand) => hand.split(' ').map(card) as [Card, Card]);
