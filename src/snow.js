// @name 雪
// @category 演出
// @desc 雪が降って下に積もる
const s = session('snow');
if (!s) return;
const { c, g } = canvas(s.root);
const flakes = Array.from({ length: 200 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: 1 + Math.random() * 3, p: Math.random() * 7 }));
const pile = new Array(Math.ceil(c.width / 6)).fill(0);
s.onStop(loop((dt, t) => {
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = '#fff';
  g.shadowColor = '#789';
  g.shadowBlur = 3;
  for (const f of flakes) {
    f.y += (20 + f.r * 18) * dt;
    f.x = (f.x + Math.sin(t + f.p) * 12 * dt + c.width) % c.width;
    const i = Math.floor(f.x / 6);
    if (f.y >= c.height - pile[i]) {
      if (pile[i] < 70) pile[i] += f.r * 0.7;
      for (const j of [i - 1, i + 1]) if (pile[j] < pile[i] - 4) pile[j] += 1;
      f.y = -5;
    }
    g.beginPath();
    g.arc(f.x, f.y, f.r, 0, 7);
    g.fill();
  }
  pile.forEach((h, i) => g.fillRect(i * 6, c.height - h, 7, h));
}));
toast('もう一度押すか Esc でとけます');
