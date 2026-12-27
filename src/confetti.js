// @name 紙吹雪
// @category 演出
// @desc 紙吹雪を降らせてお祝いする
const s = session('confetti');
if (!s) return;
const { c, g } = canvas(s.root);
const bits = Array.from({ length: 260 }, () => ({ x: Math.random() * c.width, y: -Math.random() * c.height, v: 90 + Math.random() * 180, a: Math.random() * 7, color: 'hsl(' + Math.random() * 360 + ',90%,55%)' }));
s.onStop(loop(dt => {
  g.clearRect(0, 0, c.width, c.height);
  let alive = false;
  for (const b of bits) {
    b.y += b.v * dt;
    b.a += dt * 6;
    if (b.y < c.height) alive = true;
    g.fillStyle = b.color;
    g.save();
    g.translate(b.x + Math.sin(b.a) * 14, b.y);
    g.rotate(b.a);
    g.fillRect(-5, -3, 10, 6 * Math.abs(Math.cos(b.a)) + 1);
    g.restore();
  }
  if (!alive) s.stop();
}));
