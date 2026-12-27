// @name 外貨を円に
// @category 旅行・おでかけ
// @desc レートを自分で入れて、選んだ金額を円に直す
const p = panel('exchange', '外貨を円に', 300);
if (!p) return;
const rate = field('1外貨 = 何円', localStorage.getItem('bm-rate') || '', '120px');
const amount = field('金額', (getSelection().toString().replace(/,/g, '').match(/\d{1,12}(\.\d+)?/) || [''])[0], '120px');
const out = el('div', 'font:bold 24px monospace;margin-top:6px');
const run = () => {
  localStorage.setItem('bm-rate', rate.value);
  const v = +rate.value * +amount.value.replace(/,/g, '');
  out.textContent = v ? Math.round(v).toLocaleString('ja-JP') + ' 円' : '';
};
rate.addEventListener('input', run);
amount.addEventListener('input', run);
run();
p.body.append(rate, amount, out, el('div', 'font-size:12px;color:#666', 'レートは自動で取得しません'));
