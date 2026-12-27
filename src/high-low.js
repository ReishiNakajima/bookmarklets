// @name ハイ＆ロー
// @category ゲーム
// @desc 次のカードが大きいか小さいかを当てる
const p = panel('highlow', 'ハイ＆ロー', 240);
if (!p) return;
const name = n => ({ 1: 'A', 11: 'J', 12: 'Q', 13: 'K' })[n] || String(n);
const draw = () => 1 + Math.floor(Math.random() * 13);
let card = draw();
let streak = 0;
let best = 0;
const view = el('div', 'font:bold 56px serif;text-align:center', name(card));
const info = el('div', '', '次は大きい？ 小さい？');
const guess = up => {
  const next = draw();
  const ok = next !== card && (next > card) === up;
  if (next === card) info.textContent = '同じ数（引き分け）';
  else {
    streak = ok ? streak + 1 : 0;
    best = Math.max(best, streak);
    info.textContent = (ok ? '当たり！ ' : 'はずれ… ') + '連続 ' + streak + '（最高 ' + best + '）';
  }
  card = next;
  view.textContent = name(card);
};
p.body.append(view, button('大きい', () => guess(true)), button('小さい', () => guess(false)), info);
