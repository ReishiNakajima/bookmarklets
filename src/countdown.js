// @name 年越しカウントダウン
// @category あそび
// @desc 新年まであと何秒かを表示し、0 になると花火が上がる（クリックでも打ち上がる。Esc で閉じる）
if (window.__bmYearStop) {
  window.__bmYearStop();
  return;
}
const now = new Date();
// 元日の間は、すぐにお祝いを出す
const year = now.getMonth() === 0 && now.getDate() === 1 ? now.getFullYear() : now.getFullYear() + 1;
const target = new Date(year, 0, 1).getTime();
const { host, root } = overlay();
const canvas = el('canvas', 'position:fixed;left:0;top:0;width:100vw;height:100vh;background:rgba(5,8,30,.9);cursor:pointer');
const W = canvas.width = innerWidth;
const H = canvas.height = innerHeight;
root.append(canvas);
const g = canvas.getContext('2d');
let rockets = [];
let sparks = [];
let auto = 0;
let last = 0;
let frame = 0;
const launch = (x, y) => rockets.push({ x, y: H, to: y, hue: Math.random() * 360 });
const burst = r => {
  for (let i = 0; i < 80; i++) {
    const a = Math.PI * 2 * i / 80;
    const v = 60 + Math.random() * 180;
    sparks.push({ x: r.x, y: r.to, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1 + Math.random() * 0.6, hue: r.hue + Math.random() * 30 });
  }
};
const text = (s, y, size) => {
  g.font = 'bold ' + size + 'px sans-serif';
  g.textAlign = 'center';
  g.fillStyle = '#fff';
  g.fillText(s, W / 2, y, W * 0.94);
};
const tick = t => {
  const dt = Math.min(0.05, (t - last) / 1000 || 0);
  last = t;
  const left = Math.ceil((target - Date.now()) / 1000);
  g.clearRect(0, 0, W, H);
  if (left <= 0 && (auto -= dt) <= 0) {
    launch(W * (0.15 + Math.random() * 0.7), H * (0.15 + Math.random() * 0.35));
    auto = 0.5;
  }
  rockets = rockets.filter(r => {
    r.y -= H * 0.9 * dt;
    g.fillStyle = 'hsl(' + r.hue + ',100%,80%)';
    g.fillRect(r.x - 2, r.y, 4, 12);
    if (r.y > r.to) return true;
    burst(r);
    return false;
  });
  sparks = sparks.filter(p => {
    p.life -= dt;
    p.vy += 90 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    g.fillStyle = 'hsla(' + p.hue + ',100%,65%,' + Math.max(0, Math.min(1, p.life)) + ')';
    g.fillRect(p.x - 2, p.y - 2, 4, 4);
    return p.life > 0;
  });
  if (left > 0) {
    const d = Math.floor(left / 86400);
    const p = n => String(n).padStart(2, '0');
    text(year + '年まで', H * 0.4, 28);
    text((d ? d + '日 ' : '') + p(Math.floor(left / 3600) % 24) + ':' + p(Math.floor(left / 60) % 60) + ':' + p(left % 60), H * 0.55, Math.min(96, W / 9));
  } else {
    text('あけましておめでとうございます', H * 0.55, Math.min(56, W / 18));
    text(year + '年', H * 0.68, 32);
  }
  text('クリックで花火 ／ Esc：閉じる', H - 24, 13);
  frame = requestAnimationFrame(tick);
};
const onKey = e => {
  if (e.key === 'Escape') stop();
};
const stop = () => {
  cancelAnimationFrame(frame);
  removeEventListener('keydown', onKey, true);
  host.remove();
  delete window.__bmYearStop;
};
canvas.addEventListener('click', e => launch(e.clientX, e.clientY));
addEventListener('keydown', onKey, true);
window.__bmYearStop = stop;
frame = requestAnimationFrame(tick);
