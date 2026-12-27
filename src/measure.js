// @name 画面の定規
// @category ページ点検
// @desc ドラッグした範囲の幅と高さ（px）を測る
const s = session('measure');
if (!s) return;
const layer = el('div', 'position:fixed;inset:0;cursor:crosshair');
const box = el('div', 'position:fixed;border:1px solid #e53935;background:rgba(229,57,53,.12);pointer-events:none;display:none;box-sizing:border-box');
const tip = el('div', 'position:fixed;left:50%;top:8px;transform:translateX(-50%);background:#000;color:#fff;border-radius:6px;padding:4px 12px;font:14px monospace;pointer-events:none', 'ドラッグで測る（Esc で終了）');
s.root.append(layer, box, tip);
let from = null;
layer.addEventListener('pointerdown', e => {
  from = [e.clientX, e.clientY];
  layer.setPointerCapture(e.pointerId);
});
layer.addEventListener('pointermove', e => {
  if (!from) return;
  const x = Math.min(from[0], e.clientX);
  const y = Math.min(from[1], e.clientY);
  const w = Math.abs(e.clientX - from[0]);
  const h = Math.abs(e.clientY - from[1]);
  box.style.display = 'block';
  box.style.left = x + 'px';
  box.style.top = y + 'px';
  box.style.width = w + 'px';
  box.style.height = h + 'px';
  tip.textContent = w + ' × ' + h + ' px';
});
layer.addEventListener('pointerup', () => { from = null; });
