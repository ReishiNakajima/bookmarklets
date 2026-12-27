// @name 締切から逆算
// @category 仕事・日程
// @desc 締切日と工程の日数から、各工程の開始日を営業日で出す
const p = panel('backplan', '締切から逆算', 380);
if (!p) return;
const due = el('input', 'padding:4px');
due.type = 'date';
const steps = area('工程,営業日数 を順番どおりに', '下調べ,3\n作成,5\n確認・修正,2\n提出準備,1', 100);
const out = el('div', 'white-space:pre-line;margin-top:6px;font-weight:bold');
const back = d => {
  do d.setDate(d.getDate() - 1);
  while (isOff(d));
};
const run = () => {
  if (!due.value) {
    out.textContent = '締切日を選んでください';
    return;
  }
  const end = new Date(due.value + 'T00:00');
  if (isOff(end)) back(end);
  const cur = new Date(end);
  const rows = [];
  for (const line of steps.value.split('\n').reverse()) {
    const [name, n] = line.split(/[,、\t]/);
    if (!name || !(+n > 0)) continue;
    const last = new Date(cur);
    for (let i = 1; i < +n; i++) back(cur);
    rows.unshift(name + '：' + dayLabel(cur) + (+n > 1 ? ' 〜 ' + dayLabel(last) : ''));
    back(cur);
  }
  const today = new Date(new Date().toDateString());
  const first = new Date(cur);
  do first.setDate(first.getDate() + 1);
  while (isOff(first));
  out.textContent = rows.join('\n') + '\n締切：' + dayLabel(end) + (first < today ? '\n⚠ すでに開始日を過ぎています' : '');
};
due.addEventListener('input', run);
steps.addEventListener('input', run);
run();
p.body.append(due, steps, out, copyButton('コピー', () => out.textContent));
