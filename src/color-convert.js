// @name 色の変換とコントラスト
// @category 開発・変換
// @desc HEXとRGB・HSLの変換と、文字の読みやすさの比
const p = panel('colorconv', '色の変換とコントラスト', 340);
if (!p) return;
const fg = field('文字色 例 #333333', '#333333', '140px');
const bg = field('背景色', '#ffffff', '140px');
for (const f of [fg, bg]) f.addEventListener('keydown', e => e.stopPropagation());
const view = el('div', 'margin-top:6px;padding:10px;font:16px sans-serif;border:1px solid #888', '見本の文字 Sample 123');
const out = el('div', 'white-space:pre-line;font:13px monospace;margin-top:6px');
const parse = t => {
  let h = t.trim().replace('#', '');
  if (h.length === 3) h = h.replace(/./g, '$&$&');
  return /^[0-9a-fA-F]{6}$/.test(h) ? [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)) : null;
};
const lum = c => c.map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const hsl = ([r, g, b]) => {
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const max = Math.max(x, y, z);
  const d = max - Math.min(x, y, z);
  const l = max - d / 2;
  const h = !d ? 0 : max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return 'hsl(' + Math.round(h * 60) + ', ' + Math.round(d ? d / (1 - Math.abs(2 * l - 1)) * 100 : 0) + '%, ' + Math.round(l * 100) + '%)';
};
const run = () => {
  const a = parse(fg.value);
  const b = parse(bg.value);
  if (!a || !b) {
    out.textContent = '#rrggbb の形で入れてください';
    return;
  }
  view.style.color = fg.value;
  view.style.background = bg.value;
  const [hi, lo] = [lum(a), lum(b)].sort((m, n) => n - m);
  const r = (hi + 0.05) / (lo + 0.05);
  out.textContent = 'rgb(' + a.join(', ') + ')\n' + hsl(a) + '\nコントラスト比 ' + r.toFixed(2) + '：1\n' + (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? '大きい文字なら AA' : '読みにくい');
};
fg.addEventListener('input', run);
bg.addEventListener('input', run);
run();
p.body.append(fg, bg, view, out);
