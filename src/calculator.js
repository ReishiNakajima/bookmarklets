// @name 電卓
// @category 数字と時間
// @desc 式をそのまま打って計算（1,200*1.1 など）
const calc = src => {
  const t = src.normalize('NFKC').replace(/[,\s円]/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  let i = 0;
  const num = () => {
    if (t[i] === '-') {
      i++;
      return -num();
    }
    let v;
    if (t[i] === '(') {
      i++;
      v = sum();
      i++;
    } else {
      const m = t.slice(i).match(/^\d+(\.\d+)?/);
      if (!m) return NaN;
      i += m[0].length;
      v = +m[0];
    }
    if (t[i] === '%') {
      i++;
      v /= 100;
    }
    return v;
  };
  const term = () => {
    let v = num();
    while (t[i] === '*' || t[i] === '/') v = t[i++] === '*' ? v * num() : v / num();
    return v;
  };
  const sum = () => {
    let v = term();
    while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + term() : v - term();
    return v;
  };
  const v = sum();
  return t && i === t.length && Number.isFinite(v) ? Math.round(v * 1e8) / 1e8 : null;
};
const p = panel('calc', '電卓', 280);
if (!p) return;
const input = field('式（例 1200*1.1）', getSelection().toString().trim());
const out = el('div', 'font:bold 26px monospace;cursor:pointer;min-height:34px');
const run = () => {
  const v = calc(input.value);
  out.textContent = v === null ? '' : v.toLocaleString('ja-JP', { maximumFractionDigits: 8 });
  out.dataset.v = v === null ? '' : v;
};
input.addEventListener('input', run);
input.addEventListener('keydown', e => e.stopPropagation());
out.addEventListener('click', async () => {
  await copy(out.dataset.v);
  toast('コピーしました');
});
run();
p.body.append(input, out);
input.focus();
