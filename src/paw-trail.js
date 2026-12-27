// @name 肉球の足あと
// @category ネコ
// @desc マウスの通った跡に肉球が残る
const s = session('paws');
if (!s) return;
let px = null;
let py = null;
let side = 1;
const move = e => {
  if (px === null) {
    px = e.clientX;
    py = e.clientY;
    return;
  }
  const dx = e.clientX - px;
  const dy = e.clientY - py;
  if (Math.hypot(dx, dy) < 42) return;
  side = -side;
  const a = Math.atan2(dy, dx);
  const paw = el('div', 'position:fixed;font-size:22px;line-height:1;pointer-events:none;transition:opacity 2.5s', '🐾');
  paw.style.left = e.clientX - 11 - Math.sin(a) * 9 * side + 'px';
  paw.style.top = e.clientY - 11 + Math.cos(a) * 9 * side + 'px';
  paw.style.transform = 'rotate(' + (a + Math.PI / 2) + 'rad)';
  s.root.append(paw);
  setTimeout(() => { paw.style.opacity = 0; }, 600);
  setTimeout(() => paw.remove(), 3200);
  px = e.clientX;
  py = e.clientY;
};
addEventListener('pointermove', move, true);
s.onStop(() => removeEventListener('pointermove', move, true));
toast('もう一度押すか Esc で終了');
