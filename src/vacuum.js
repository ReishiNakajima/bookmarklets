// @name 大掃除
// @category あそび
// @desc 掃除機がマウスを追って文字や画像を吸い込む（Esc で終了して元に戻る）
if (window.__bmVacuumStop) {
  window.__bmVacuumStop();
  return;
}
const R = 45;
const wraps = [];
const items = new Set();
const hidden = [];
let count = 0;
// 見えている分だけ用意し、スクロールしたら足す
const prepare = () => {
  const w = wrapText(/[\s\S]{1,2}/gu, true);
  wraps.push(w);
  w.spans.forEach(s => items.add(s));
  document.querySelectorAll('img,video,canvas,button,input,svg').forEach(e => items.add(e));
};
prepare();
const { host, root } = overlay();
host.style.pointerEvents = 'none';
const nozzle = el('div', 'position:fixed;left:-99px;top:-99px;width:90px;height:90px;margin:-45px 0 0 -45px;border:3px dashed #888;border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:44px', '🌀');
const bar = el('div', 'position:fixed;left:50%;top:8px;transform:translateX(-50%);white-space:nowrap;background:rgba(0,0,0,.85);color:#fff;padding:6px 12px;border-radius:6px;font:13px/1.6 sans-serif', '大掃除中 ／ Esc：終了');
root.append(nozzle, bar);
let x = -999;
let y = -999;
let angle = 0;
let frame = 0;
const suck = node => {
  const r = node.getBoundingClientRect();
  items.delete(node);
  if (!r.width || !r.height) return;
  const tag = node.tagName;
  let ghost;
  if (tag === 'SPAN') {
    const s = getComputedStyle(node);
    ghost = el('span', 'white-space:pre', node.textContent);
    ghost.style.font = s.font;
    ghost.style.color = s.color;
  } else if (tag === 'IMG') {
    ghost = el('img');
    ghost.src = node.currentSrc || node.src;
  } else {
    ghost = el('div', 'background:#999;border-radius:4px');
  }
  Object.assign(ghost.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: '0' });
  root.append(ghost);
  hidden.push(restyle(node, { visibility: 'hidden' }));
  ghost.animate(
    [{ transform: 'none' }, { transform: 'translate(' + (x - r.left - r.width / 2) + 'px,' + (y - r.top - r.height / 2) + 'px) rotate(540deg) scale(0)' }],
    { duration: 450, easing: 'ease-in', fill: 'forwards' },
  ).onfinish = () => ghost.remove();
  bar.textContent = '吸い込んだ数：' + ++count + ' ／ Esc：終了';
};
const tick = () => {
  angle = (angle + 12) % 360;
  nozzle.style.transform = 'rotate(' + angle + 'deg)';
  for (let dx = -R; dx <= R; dx += 15) {
    for (let dy = -R; dy <= R; dy += 15) {
      if (dx * dx + dy * dy > R * R) continue;
      for (const node of document.elementsFromPoint(x + dx, y + dy)) if (items.has(node)) suck(node);
    }
  }
  frame = requestAnimationFrame(tick);
};
const onMove = e => {
  x = e.clientX;
  y = e.clientY;
  nozzle.style.left = x + 'px';
  nozzle.style.top = y + 'px';
};
let timer = 0;
const onScroll = () => {
  clearTimeout(timer);
  timer = setTimeout(prepare, 200);
};
const stop = () => {
  cancelAnimationFrame(frame);
  clearTimeout(timer);
  removeEventListener('mousemove', onMove, true);
  removeEventListener('scroll', onScroll, true);
  removeEventListener('keydown', onKey, true);
  hidden.reverse().forEach(f => f());
  wraps.reverse().forEach(w => w.unwrap());
  host.remove();
  delete window.__bmVacuumStop;
};
const onKey = e => {
  if (e.key === 'Escape') stop();
};
addEventListener('mousemove', onMove, true);
addEventListener('scroll', onScroll, true);
addEventListener('keydown', onKey, true);
window.__bmVacuumStop = stop;
tick();
