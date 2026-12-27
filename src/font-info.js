// @name 文字の書体を調べる
// @category ページ点検
// @desc マウスを乗せた文字の書体・大きさ・色を出す
const s = session('fontinfo');
if (!s) return;
const tip = el('div', 'position:fixed;left:0;top:0;background:rgba(0,0,0,.85);color:#fff;border-radius:6px;padding:4px 10px;font:12px/1.6 sans-serif;white-space:pre;pointer-events:none;display:none');
s.root.append(tip);
const move = e => {
  const t = e.target;
  if (!(t instanceof Element) || t === s.host) return;
  const c = getComputedStyle(t);
  tip.textContent = c.fontFamily.slice(0, 60) + '\n' + c.fontSize + ' ／ 行 ' + c.lineHeight + ' ／ 太さ ' + c.fontWeight + '\n文字 ' + c.color + '\n背景 ' + c.backgroundColor;
  tip.style.display = 'block';
  tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 4) + 'px';
  tip.style.top = Math.min(e.clientY + 14, innerHeight - tip.offsetHeight - 4) + 'px';
};
addEventListener('pointermove', move, true);
s.onStop(() => removeEventListener('pointermove', move, true));
toast('もう一度押すか Esc で終了');
