// @name 蛍
// @category 息抜き
// @desc 暗くした画面に蛍が飛ぶ
const s = session('fireflies');
if (!s) return;
const { c, g } = canvas(s.root);
const bugs = Array.from({ length: 35 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, a: Math.random() * 7, p: Math.random() * 7 }));
s.onStop(loop((dt, t) => {
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = 'rgba(5,15,30,.82)';
  g.fillRect(0, 0, c.width, c.height);
  for (const b of bugs) {
    b.a += (Math.random() - 0.5) * dt * 6;
    b.x = (b.x + Math.cos(b.a) * 30 * dt + c.width) % c.width;
    b.y = (b.y + Math.sin(b.a) * 30 * dt + c.height) % c.height;
    const glow = Math.max(0, Math.sin(t * 1.4 + b.p));
    const r = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, 16);
    r.addColorStop(0, 'rgba(220,255,120,' + glow + ')');
    r.addColorStop(1, 'rgba(220,255,120,0)');
    g.fillStyle = r;
    g.fillRect(b.x - 16, b.y - 16, 32, 32);
  }
}));
toast('もう一度押すか Esc で終了');
