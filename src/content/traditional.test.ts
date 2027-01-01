const toTraditional: (text: string) => string = require('../../scripts/traditional');

test.each([
  ['松凶玩家加注，跟注站不弃牌。', '鬆凶玩家加注，跟注站不棄牌。'],
  ['GTO 玩家什么都不用改', 'GTO 玩家什麼都不用改'],
  ['第一次上桌几乎人人都会犯的错', '第一次上桌幾乎人人都會犯的錯'],
  ['你最多只能赢 40，算算账。', '你最多只能贏 40，算算帳。'],
  ['不同类型的“红桃”', '不同類型的「紅心」'],
  ['[牌型](/learn/hand-rankings/) `Ah Kd`', '[牌型](/learn/hand-rankings/) `Ah Kd`'],
])('%s', (simplified, traditional) => {
  expect(toTraditional(simplified)).toBe(traditional);
});

export {};
