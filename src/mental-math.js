// @name 暗算ドリル
// @category 勉強・語学
// @desc 足し算・引き算・かけ算を10問
const p = panel('math', '暗算ドリル', 260);
if (!p) return;
const q = el('div', 'font:bold 30px monospace;text-align:center');
const input = field('答えて Enter', '');
const info = el('div');
let n = 0;
let ok = 0;
let answer = 0;
let start = Date.now();
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const next = () => {
  const op = r(0, 2);
  const a = op === 2 ? r(3, 19) : r(12, 99);
  const b = op === 2 ? r(3, 9) : r(12, 99);
  const [x, y] = op === 1 && b > a ? [b, a] : [a, b];
  answer = op === 0 ? x + y : op === 1 ? x - y : x * y;
  q.textContent = x + ' ' + '+−×'[op] + ' ' + y;
};
input.addEventListener('keydown', e => {
  e.stopPropagation();
  if (e.key !== 'Enter' || n >= 10 || !input.value) return;
  const right = +input.value.normalize('NFKC') === answer;
  ok += right;
  n++;
  info.textContent = right ? '○' : '× 答えは ' + answer;
  input.value = '';
  if (n === 10) info.textContent = ok + ' / 10 問正解（' + Math.round((Date.now() - start) / 1000) + ' 秒）';
  else next();
});
p.body.append(q, input, info, button('もう一回', () => {
  n = ok = 0;
  start = Date.now();
  info.textContent = '';
  next();
}));
next();
input.focus();
