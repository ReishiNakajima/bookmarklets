// @name 会議の値段
// @category 数字と時間
// @desc 人数と時給から、会議にかかった金額を数え上げる
const p = panel('meetingcost', '会議の値段', 260);
if (!p) return;
const people = field('人数', '5', '80px');
const wage = field('時給（円）', '4000', '100px');
const money = el('div', 'font:bold 34px monospace', '0 円');
let total = 0;
let running = false;
let last = Date.now();
p.body.append(people, el('span', '', '人 × 時給'), wage, money, button('開始／停止', () => {
  running = !running;
  last = Date.now();
}), button('戻す', () => {
  total = 0;
  money.textContent = '0 円';
}));
const id = setInterval(() => {
  if (!running) return;
  total += (Date.now() - last) / 3600000 * (+people.value || 0) * (+wage.value || 0);
  last = Date.now();
  money.textContent = Math.floor(total).toLocaleString('ja-JP') + ' 円';
}, 200);
p.onStop(() => clearInterval(id));
