// @name 旅費の見積もり
// @category 旅行・おでかけ
// @desc 交通・宿・食事などを入れて合計と1人分を出す
const p = panel('tripcost', '旅費の見積もり', 300);
if (!p) return;
const inputs = ['交通費', '宿泊費', '食費', '観光・体験', 'お土産', 'その他'].map(n => {
  const row = el('div', 'display:flex;justify-content:space-between;align-items:center');
  const i = field('0', '', '130px');
  row.append(el('span', '', n), i);
  p.body.append(row);
  return { n, i };
});
const people = field('人数', '1', '70px');
const out = el('div', 'font-weight:bold;margin-top:6px');
const run = () => {
  const sum = inputs.reduce((a, x) => a + (+x.i.value.replace(/,/g, '') || 0), 0);
  out.textContent = '合計 ' + sum.toLocaleString('ja-JP') + ' 円／1人 ' + Math.ceil(sum / Math.max(1, +people.value)).toLocaleString('ja-JP') + ' 円';
};
p.body.addEventListener('input', run);
p.body.append(el('span', '', '人数 '), people, out, copyButton('コピー', () => inputs.filter(x => x.i.value).map(x => x.n + '：' + x.i.value).concat(out.textContent).join('\n')));
run();
