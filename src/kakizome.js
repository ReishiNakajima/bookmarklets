// @name 書き初め
// @category あそび
// @desc 画面が半紙になり、マウスや指で筆書きできる。画像で保存もできる（Esc で閉じる）
if (window.__bmFudeStop) {
  window.__bmFudeStop();
  return;
}
const THEMES = ['謹賀新年', '初夢', '一富士二鷹', '福', '笑門来福', '初日の出', '無病息災', '挑戦', '健康第一', '飛躍'];
const theme = () => THEMES[Math.floor(Math.random() * THEMES.length)];
const { host, root } = overlay();
const back = el('div', 'position:fixed;inset:0;background:rgba(60,20,20,.85);display:flex;align-items:center;justify-content:center;gap:16px');
const canvas = el('canvas', 'background:#fbf9f1;box-shadow:0 6px 30px rgba(0,0,0,.5);cursor:crosshair;touch-action:none');
const h = Math.round(innerHeight * 0.9);
const w = Math.round(Math.min(h * 0.7, innerWidth - 200));
canvas.width = w;
canvas.height = h;
const g = canvas.getContext('2d');
const clear = () => {
  g.fillStyle = '#fbf9f1';
  g.fillRect(0, 0, w, h);
};
clear();
let last = null;
let width = 0;
const full = w / 14;
const point = e => {
  const r = canvas.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top, t: e.timeStamp };
};
const dot = (x, y, size) => {
  g.fillStyle = 'rgba(15,12,10,.92)';
  g.beginPath();
  g.arc(x, y, size / 2, 0, Math.PI * 2);
  g.fill();
};
canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture(e.pointerId);
  last = point(e);
  width = full;
  dot(last.x, last.y, width);
});
canvas.addEventListener('pointermove', e => {
  if (!last) return;
  const p = point(e);
  const d = Math.hypot(p.x - last.x, p.y - last.y);
  // ゆっくり書くと太く、速く払うと細くなる
  const speed = d / Math.max(1, p.t - last.t);
  const target = Math.max(full * 0.2, full * (1 - speed / 3));
  const from = width;
  width += (target - width) * 0.3;
  for (let i = 1; i <= d; i++) dot(last.x + (p.x - last.x) * i / d, last.y + (p.y - last.y) * i / d, from + (width - from) * i / d);
  last = p;
});
for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => last = null);
const side = el('div', 'display:flex;flex-direction:column;gap:10px;align-items:center;color:#fff;font:13px sans-serif');
const title = el('div', 'writing-mode:vertical-rl;font:bold 26px/1.4 serif;letter-spacing:.3em;margin-bottom:12px', 'お題：' + theme());
const button = (label, onClick) => {
  const b = el('button', 'width:96px;padding:6px;cursor:pointer;border:1px solid #fff;border-radius:6px;background:transparent;color:#fff;font:13px sans-serif', label);
  b.addEventListener('click', onClick);
  return b;
};
const onKey = e => {
  if (e.key === 'Escape') stop();
};
const stop = () => {
  removeEventListener('keydown', onKey, true);
  host.remove();
  delete window.__bmFudeStop;
};
side.append(title,
  button('お題を変える', () => title.textContent = 'お題：' + theme()),
  button('書き直す', clear),
  button('画像で保存', () => {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'kakizome.png';
    a.click();
  }),
  button('閉じる', stop));
back.append(canvas, side);
root.append(back);
addEventListener('keydown', onKey, true);
window.__bmFudeStop = stop;
