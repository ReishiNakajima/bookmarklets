// @name 水槽
// @category 息抜き
// @desc 画面の下が水槽になり、魚が泳ぐ。水の中をクリックするとエサが落ちる（もう一度押すか Esc で終了）
const s = session('aquarium');
if (!s) return;
const H = 220;
const canvas = el('canvas', 'position:fixed;left:0;bottom:0;width:100vw;height:' + H + 'px;cursor:pointer');
const W = canvas.width = innerWidth;
canvas.height = H;
s.root.append(canvas);
const g = canvas.getContext('2d');
const rand = (a, b) => a + Math.random() * (b - a);
const fish = Array.from({ length: 9 }, (_, i) => ({ x: rand(0, W), y: rand(30, H - 40), vx: rand(25, 60) * (i % 2 ? 1 : -1), vy: 0, size: rand(12, 24), hue: [18, 30, 45, 200, 340][i % 5] }));
const food = [];
const bubbles = [];
let last = 0;
let frame = 0;
canvas.addEventListener('click', e => {
  const r = canvas.getBoundingClientRect();
  for (let i = 0; i < 3; i++) food.push({ x: e.clientX - r.left + rand(-12, 12), y: e.clientY - r.top });
});
const tick = now => {
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  const t = now / 1000;
  last = now;
  const water = g.createLinearGradient(0, 0, 0, H);
  water.addColorStop(0, 'rgba(120,200,240,.45)');
  water.addColorStop(1, 'rgba(20,80,150,.85)');
  g.clearRect(0, 0, W, H);
  g.fillStyle = water;
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#d9c48f';
  g.fillRect(0, H - 14, W, 14);
  g.strokeStyle = '#2e8b57';
  g.lineWidth = 6;
  g.lineCap = 'round';
  for (let x = 30; x < W; x += 140) {
    g.beginPath();
    g.moveTo(x, H - 12);
    g.quadraticCurveTo(x + Math.sin(t + x) * 22, H - 55, x + Math.sin(t * 1.3 + x) * 14, H - 95);
    g.stroke();
  }
  if (Math.random() < dt * 3) bubbles.push({ x: rand(0, W), y: H - 14, r: rand(2, 5) });
  g.strokeStyle = 'rgba(255,255,255,.8)';
  g.lineWidth = 1;
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    b.y -= 40 * dt;
    g.beginPath();
    g.arc(b.x + Math.sin(t * 3 + b.r) * 3, b.y, b.r, 0, Math.PI * 2);
    g.stroke();
    if (b.y < 6) bubbles.splice(i, 1);
  }
  g.fillStyle = '#7a4a1e';
  for (const f of food) {
    f.y = Math.min(H - 18, f.y + 28 * dt);
    g.fillRect(f.x - 2, f.y - 2, 5, 5);
  }
  for (const f of fish) {
    // 近いエサがあれば向かう
    const near = food.map(o => ({ o, d: Math.hypot(o.x - f.x, o.y - f.y) })).sort((a, b) => a.d - b.d)[0];
    if (near && near.d < 320) {
      f.vx += ((near.o.x - f.x) / near.d * 90 - f.vx) * dt * 3;
      f.vy += ((near.o.y - f.y) / near.d * 90 - f.vy) * dt * 3;
      if (near.d < f.size) food.splice(food.indexOf(near.o), 1);
    } else {
      f.vy += (rand(-30, 30) - f.vy * 0.8) * dt;
      f.vx += (Math.sign(f.vx || 1) * 40 - f.vx) * dt * 0.5;
    }
    if (f.x < -30) f.vx = Math.abs(f.vx);
    if (f.x > W + 30) f.vx = -Math.abs(f.vx);
    if (f.y < 20) f.vy = Math.abs(f.vy);
    if (f.y > H - 30) f.vy = -Math.abs(f.vy);
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    g.save();
    g.translate(f.x, f.y);
    g.scale(f.vx < 0 ? -1 : 1, 1);
    g.fillStyle = 'hsl(' + f.hue + ',85%,60%)';
    g.beginPath();
    g.ellipse(0, 0, f.size, f.size * 0.55, 0, 0, Math.PI * 2);
    g.fill();
    const flap = Math.sin(t * 9 + f.size) * f.size * 0.18;
    g.beginPath();
    g.moveTo(-f.size * 0.8, 0);
    g.lineTo(-f.size * 1.55, -f.size * 0.55 + flap);
    g.lineTo(-f.size * 1.55, f.size * 0.55 + flap);
    g.fill();
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(f.size * 0.5, -f.size * 0.1, f.size * 0.17, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#111';
    g.beginPath();
    g.arc(f.size * 0.54, -f.size * 0.1, f.size * 0.09, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  frame = requestAnimationFrame(tick);
};
frame = requestAnimationFrame(tick);
s.onStop(() => cancelAnimationFrame(frame));
