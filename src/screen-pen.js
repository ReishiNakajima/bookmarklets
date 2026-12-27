// @name 画面に書き込む
// @category 仕事・時短
// @desc 会議や画面共有で、ページの上に線・矢印・囲みを描く
const s = session('pen');
if (!s) return;
const c = el('canvas', 'position:fixed;left:0;top:0;width:100vw;height:100vh;cursor:crosshair;touch-action:none');
c.width = innerWidth;
c.height = innerHeight;
const g = c.getContext('2d');
const shapes = [];
let mode = 'line';
let color = '#e53935';
let cur = null;
const paint = () => {
  g.clearRect(0, 0, c.width, c.height);
  for (const x of shapes) {
    g.strokeStyle = x.color;
    g.lineWidth = x.mode === 'mark' ? 18 : 4;
    g.globalAlpha = x.mode === 'mark' ? 0.35 : 1;
    g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    const [a, b] = [x.points[0], x.points[x.points.length - 1]];
    if (x.mode === 'box') g.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    else if (x.mode === 'arrow') {
      const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
      g.moveTo(...a);
      g.lineTo(...b);
      for (const d of [2.6, -2.6]) {
        g.moveTo(...b);
        g.lineTo(b[0] + 18 * Math.cos(t + d), b[1] + 18 * Math.sin(t + d));
      }
    } else x.points.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q));
    g.stroke();
    g.globalAlpha = 1;
  }
};
c.addEventListener('pointerdown', e => {
  cur = { mode, color, points: [[e.clientX, e.clientY]] };
  shapes.push(cur);
  c.setPointerCapture(e.pointerId);
});
c.addEventListener('pointermove', e => {
  if (!cur) return;
  cur.points.push([e.clientX, e.clientY]);
  paint();
});
c.addEventListener('pointerup', () => { cur = null; });
const bar = el('div', 'position:fixed;left:50%;bottom:12px;transform:translateX(-50%);background:#fff;border:1px solid #888;border-radius:10px;padding:2px 8px 6px;white-space:nowrap');
for (const [name, m] of [['ペン', 'line'], ['マーカー', 'mark'], ['矢印', 'arrow'], ['囲み', 'box']]) bar.append(button(name, () => { mode = m; }));
for (const [name, v] of [['赤', '#e53935'], ['青', '#1a66d6'], ['黄', '#ffca00']]) bar.append(button(name, () => { color = v; }));
bar.append(button('戻す', () => { shapes.pop(); paint(); }), button('全消し', () => { shapes.length = 0; paint(); }), button('終了', s.stop));
s.root.append(c, bar);
