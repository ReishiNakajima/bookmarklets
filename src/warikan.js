// @name 割り勘
// @category 数字と時間
// @desc 金額と人数から1人分を計算（百円単位の切り上げも）
const p = panel('warikan', '割り勘', 280);
if (!p) return;
const total = field('合計金額', '', '130px');
const n = field('人数', '4', '70px');
const out = el('div', 'white-space:pre-line;margin-top:6px');
const run = () => {
  const t = +total.value.replace(/[,円]/g, '');
  const k = Math.floor(+n.value);
  if (!(t > 0 && k > 0)) {
    out.textContent = '';
    return;
  }
  const up = u => Math.ceil(t / k / u) * u;
  out.textContent = [1, 100, 500].map(u => u + '円単位：1人 ' + up(u).toLocaleString('ja-JP') + ' 円（余り ' + (up(u) * k - t).toLocaleString('ja-JP') + ' 円）').join('\n');
};
total.addEventListener('input', run);
n.addEventListener('input', run);
p.body.append(total, n, out, copyButton('コピー', () => out.textContent));
