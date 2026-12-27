// @name 焚き火
// @category 息抜き
// @desc 画面の下で火がゆらめく
const s = session('fire');
if (!s) return;
const { c, g } = canvas(s.root);
const sparks = [];
s.onStop(loop(dt => {
  g.clearRect(0, 0, c.width, c.height);
  const cx = c.width / 2;
  const base = c.height - 30;
  for (let i = 0; i < 4; i++) sparks.push({ x: cx + (Math.random() - 0.5) * 90, y: base, vx: (Math.random() - 0.5) * 24, life: 1, r: 10 + Math.random() * 16 });
  g.globalCompositeOperation = 'source-over';
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    p.life -= dt * 0.9;
    if (p.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }
    p.y -= 110 * dt;
    p.x += (p.vx + (cx - p.x) * 0.6) * dt;
    g.fillStyle = 'hsla(' + p.life * 55 + ',100%,55%,' + p.life * 0.45 + ')';
    g.beginPath();
    g.arc(p.x, p.y, p.r * p.life, 0, 7);
    g.fill();
  }
  g.fillStyle = '#5b3a21';
  g.save();
  g.translate(cx, base + 8);
  for (const a of [0.2, -0.2]) {
    g.rotate(a);
    g.fillRect(-70, -7, 140, 14);
    g.rotate(-a);
  }
  g.restore();
}));
toast('もう一度押すか Esc で消えます');
