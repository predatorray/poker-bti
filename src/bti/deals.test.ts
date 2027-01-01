import { DEALS } from './deals';
import { NUM_QUESTIONS } from './questions';

describe('hole cards dealt in the wizard', () => {
  test('every question gets a hand', () => {
    expect(DEALS).toHaveLength(NUM_QUESTIONS);
  });

  test('no card appears twice', () => {
    const cards = DEALS.flat().map((c) => c.rank + c.suit);
    expect(new Set(cards).size).toBe(NUM_QUESTIONS * 2);
  });
});
