/** Best to worst, in the order of the `hand_names` translations. */
export const HAND_RANKINGS: { cards: string[]; /** Out of SEVEN_CARD_HANDS. */ count: number }[] = [
  { cards: ['As', 'Ks', 'Qs', 'Js', '10s'], count: 4324 },
  { cards: ['9h', '8h', '7h', '6h', '5h'], count: 37260 },
  { cards: ['Qs', 'Qh', 'Qd', 'Qc', '7s'], count: 224848 },
  { cards: ['Ks', 'Kh', 'Kd', '4c', '4h'], count: 3473184 },
  { cards: ['Ad', 'Jd', '8d', '6d', '2d'], count: 4047644 },
  { cards: ['10c', '9d', '8s', '7h', '6c'], count: 6180020 },
  { cards: ['8s', '8h', '8d', 'Kc', '3d'], count: 6461620 },
  { cards: ['As', 'Ac', '9h', '9d', 'Qs'], count: 31433400 },
  { cards: ['Js', 'Jh', 'Ad', '7c', '4s'], count: 58627800 },
  { cards: ['Ac', 'Qd', '9s', '5h', '3c'], count: 23294460 },
];

/** Ways to deal two hole cards and a full board: 52 choose 7. */
export const SEVEN_CARD_HANDS = 133784560;
