import { ALL_TYPE_CODES } from '../bti/types';
import { HAND_RANKINGS, SEVEN_CARD_HANDS } from './handRankings';
import { recommendedGuides } from './recommendedGuides';
import { shareOfHands, tierOf } from './startingHands';
import { getContentIndex } from './store';

describe('starting hand chart', () => {
  test.each([
    ['A', 'A', false, 'early'],
    ['5', '5', false, 'early'],
    ['4', '4', false, 'cutoff'],
    ['A', '5', true, 'early'],
    ['A', '4', true, 'cutoff'],
    ['A', 'T', false, 'cutoff'],
    ['A', '2', false, 'button'],
    ['T', '9', false, 'button'],
    ['7', '2', false, undefined],
    ['K', '4', true, undefined],
  ])('%s%s suited=%s -> %s', (high, low, suited, tier) => {
    expect(tierOf(high, low, suited)).toBe(tier);
  });

  test('later seats play more hands', () => {
    // 55 to AA (60 combos), 12 suited hands (48), and AK, AQ, AJ and KQ offsuit (48).
    expect(shareOfHands('early')).toBeCloseTo(156 / 1326);
    expect(shareOfHands('cutoff')).toBeCloseTo(0.198, 3);
    expect(shareOfHands('button')).toBeCloseTo(0.35, 2);
  });
});

test('the hand ranking counts cover every seven-card hand', () => {
  expect(HAND_RANKINGS.reduce((sum, { count }) => sum + count, 0)).toBe(SEVEN_CARD_HANDS);
});

test('every type is pointed to guides that exist', () => {
  const slugs = getContentIndex('en').guides.map((g) => g.slug);
  for (const code of ALL_TYPE_CODES) {
    const guides = recommendedGuides(code);
    expect(new Set(guides).size).toBe(4);
    for (const slug of guides) expect(slugs).toContain(slug);
  }
});
