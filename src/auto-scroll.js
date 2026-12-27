// @name 自動スクロール
// @category 読みやすく
// @desc 手を使わずに少しずつ下へ送る。速さを変えられる
const p = panel('autoscroll', '自動スクロール', 220);
if (!p) return;
let speed = 40;
let rest = 0;
const scroller = document.scrollingElement;
const label = el('b', 'margin-left:8px', '速さ 40');
const set = v => {
  speed = Math.max(0, Math.min(300, v));
  label.textContent = '速さ ' + speed;
};
p.body.append(button('遅く', () => set(speed - 10)), button('速く', () => set(speed + 10)), button('一時停止', () => set(speed ? 0 : 40)), label);
p.onStop(loop(dt => {
  rest += speed * dt;
  const n = Math.floor(rest);
  if (n) scroller.scrollBy({ top: n, behavior: 'instant' });
  rest -= n;
}));
