// @name 割合と消費税
// @category 数字と時間
// @desc 税込・税抜・何％引き・増減率を一度に出す
const p = panel('percent', '割合と消費税', 300);
if (!p) return;
const a = field('金額', (getSelection().toString().replace(/,/g, '').match(/\d{1,12}(\.\d+)?/) || [''])[0], '130px');
const b = field('比べる金額（任意）', '', '130px');
const out = el('div', 'white-space:pre-line;margin-top:6px');
const run = () => {
  const x = +a.value.replace(/,/g, '');
  const y = +b.value.replace(/,/g, '');
  const yen = n => Math.floor(n + 1e-6).toLocaleString('ja-JP') + ' 円';
  out.textContent = !x ? '' : ['税込10%：' + yen(x * 1.1), '税込8%：' + yen(x * 1.08), '税抜（10%込から）：' + yen(x / 1.1), '10%引き：' + yen(x * 0.9), '20%引き：' + yen(x * 0.8), '30%引き：' + yen(x * 0.7)].concat(y ? ['', '比べる方は ' + (y / x * 100).toFixed(1) + '%', '増減 ' + ((y - x) / x * 100).toFixed(1) + '%'] : []).join('\n');
};
a.addEventListener('input', run);
b.addEventListener('input', run);
run();
p.body.append(a, b, out);
