// @name 衝動買いストッパー
// @category 買い物
// @desc 買う前の5つの質問と10秒の待ち時間
const p = panel('brake', 'ちょっと待って', 300);
if (!p) return;
const boxes = ['似たものを持っていない', '1か月に何回使うか言える', '置き場所が決まっている', '値段を他の店と比べた', '明日になっても欲しいと思う'].map(t => {
  const l = el('label', 'display:block;cursor:pointer');
  const c = el('input', 'margin-right:6px');
  c.type = 'checkbox';
  l.append(c, t);
  p.body.append(l);
  return c;
});
let wait = 10;
const out = el('div', 'font-weight:bold;margin-top:6px');
const show = () => {
  const n = boxes.filter(c => c.checked).length;
  out.textContent = wait > 0 ? wait + ' 秒考えましょう' : n === 5 ? '買ってよさそうです' : 'はい が ' + n + ' / 5。今日は見送りも手です';
};
p.body.addEventListener('change', show);
p.body.append(out);
show();
const id = setInterval(() => {
  wait--;
  show();
  if (wait <= 0) clearInterval(id);
}, 1000);
p.onStop(() => clearInterval(id));
