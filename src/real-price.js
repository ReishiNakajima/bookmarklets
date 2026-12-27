// @name 実質いくら
// @category 買い物
// @desc クーポン・ポイント・送料を入れて、実際の負担を出す
const p = panel('realprice', '実質いくら', 280);
if (!p) return;
const make = (n, v) => {
  const row = el('div', 'display:flex;justify-content:space-between;align-items:center');
  const i = field('0', v, '120px');
  row.append(el('span', '', n), i);
  p.body.append(row);
  return () => +i.value.replace(/,/g, '') || 0;
};
const price = make('値段', (getSelection().toString().replace(/,/g, '').match(/\d{1,10}/) || [''])[0]);
const off = make('クーポン（円）', '');
const ship = make('送料', '');
const point = make('ポイント（%）', '');
const out = el('div', 'font-weight:bold;margin-top:6px;white-space:pre-line');
const run = () => {
  const pay = Math.max(0, price() - off()) + ship();
  const back = Math.floor(Math.max(0, price() - off()) * point() / 100);
  out.textContent = '支払い ' + pay.toLocaleString('ja-JP') + ' 円\n実質 ' + (pay - back).toLocaleString('ja-JP') + ' 円（ポイント ' + back.toLocaleString('ja-JP') + '）';
};
p.body.addEventListener('input', run);
p.body.append(out);
run();
