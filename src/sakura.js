// @name 桜吹雪
// @category 演出
// @desc 花びらが舞う
const s = session('sakura');
if (!s) return;
const { c, g } = canvas(s.root);
const petals = Array.from({ length: 80 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, v: 30 + Math.random() * 50, a: Math.random() * 7, r: 5 + Math.random() * 5 }));
s.onStop(loop(dt => {
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = 'rgba(255,170,195,.85)';
  for (const p of petals) {
    p.y += p.v * dt;
    p.x += (40 + Math.sin(p.a) * 40) * dt;
    p.a += dt * 2;
    if (p.y > c.height) p.y = -10;
    if (p.x > c.width) p.x = -10;
    g.beginPath();
    g.ellipse(p.x, p.y, p.r, p.r * 0.6 * Math.abs(Math.cos(p.a)) + 1, p.a, 0, 7);
    g.fill();
  }
}));
toast('もう一度押すか Esc で終了');
