// @name 分割払いの総額
// @category 買い物
// @desc 回数と年率から、毎月の支払いと手数料を出す
const p = panel('installment', '分割払いの総額', 300);
if (!p) return;
const price = field('金額', (getSelection().toString().replace(/,/g, '').match(/\d{1,10}/) || [''])[0], '110px');
const count = field('回数', '12', '60px');
const rate = field('年率%', '15', '60px');
const out = el('div', 'margin-top:6px;white-space:pre-line;font-weight:bold');
const run = () => {
  const P = +price.value.replace(/,/g, '');
  const n = Math.floor(+count.value);
  const r = +rate.value / 1200;
  if (!(P > 0 && n > 0)) {
    out.textContent = '';
    return;
  }
  const m = r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n;
  out.textContent = '毎月 約 ' + Math.ceil(m).toLocaleString('ja-JP') + ' 円\n総額 約 ' + Math.round(m * n).toLocaleString('ja-JP') + ' 円\n手数料 約 ' + Math.round(m * n - P).toLocaleString('ja-JP') + ' 円';
};
p.body.addEventListener('input', run);
p.body.append(price, count, rate, out, el('div', 'font-size:12px;color:#666', '元利均等で計算した目安です'));
run();
