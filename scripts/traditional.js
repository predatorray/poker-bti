// Turns the Simplified Chinese in content/ into Traditional for Taiwan and Hong Kong.
// OpenCC picks the characters and Taiwanese vocabulary. POKER then fixes what it gets
// wrong at a card table and keeps to the words in src/i18n/locales/zh-hant.ts.
// Applied in order.

const OpenCC = require('opencc-js');

const POKER = [
  ['玩傢什麼', '玩家什麼'],
  ['桌几乎', '桌幾乎'],
  ['最多隻', '最多只'],
  ['佈德瓦', '布德瓦'],
  ['型別', '類型'],
  ['加註', '加注'],
  ['下註', '下注'],
  ['跟註', '跟注'],
  ['盲註', '盲注'],
  ['兇', '凶'],
  ['松凶', '鬆凶'],
  ['松弱', '鬆弱'],
  ['算松', '算鬆'],
  ['賬', '帳'],
  ['演算法很簡單', '算法很簡單'],
  ['高階', '高端'],
  ['報道', '報導'],
  ['平臺', '平台'],
  ['儘量', '盡量'],
  ['溼', '濕'],
  ['水平', '水準'],
  ['檢視', '查看'],
  ['教程', '教學'],
  ['測試', '測驗'],
  ['工資', '薪水'],
  ['攝像機', '攝影機'],
  ['紅桃', '紅心'],
  ['方差', '變異數'],
  ['GTO 黨', 'GTO 派'],
  ['直覺黨', '直覺派'],
  ['T 是上頭', 'T 是暴走'],
  ['得州', '德州'],
  ['黑山', '蒙特內哥羅'],
  ['蒙特卡洛', '蒙地卡羅'],
  ['馬特·達蒙', '麥特·戴蒙'],
  ['茉莉牌局', '決勝女王'],
  ['007：大戰皇家賭場', '007首部曲：皇家夜總會'],
  ['一次暴擊之後', '一次 bad beat 之後'],
  ['百萬美元暴擊', '百萬美元 bad beat'],
  ['最慘暴擊', '最慘 bad beat'],
  ['剛才的暴擊講', '剛才的 bad beat 講'],
  ['暴擊（Bad beat）', 'Bad beat'],
  ['“', '「'],
  ['”', '」'],
  ['‘', '『'],
  ['’', '』'],
];

const convert = OpenCC.Converter({ from: 'cn', to: 'twp' });

module.exports = (simplified) => POKER.reduce((text, [from, to]) => text.split(from).join(to), convert(simplified));
