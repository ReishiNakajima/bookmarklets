// @name 単価くらべ
// @category 買い物
// @desc 値段と量を入れて、どれが得かを比べる
const p = panel('unitprice', '単価くらべ', 320);
if (!p) return;
const rows = ['A', 'B', 'C'].map(n => {
  const row = el('div');
  const price = field('値段（円）', '', '90px');
  const amount = field('量（g・個など）', '', '110px');
  const out = el('span', 'font-weight:bold');
  row.append(el('b', '', n + ' '), price, amount, out);
  p.body.append(row);
  return { n, price, amount, out };
});
p.body.addEventListener('input', () => {
  const v = rows.map(r => +r.price.value / +r.amount.value || 0);
  const best = Math.min(...v.filter(x => x > 0));
  rows.forEach((r, i) => {
    r.out.textContent = v[i] ? (Math.round(v[i] * 100) / 100) + ' 円' + (v[i] === best ? ' ◎' : '') : '';
  });
});
