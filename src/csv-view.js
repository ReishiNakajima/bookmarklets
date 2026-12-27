// @name CSVを表で見る
// @category 仕事・表と入力
// @desc 貼ったCSVやタブ区切りを表にして、表計算へ貼れる形でコピー
const p = panel('csv', 'CSVを表で見る', 640);
if (!p) return;
const input = area('CSV / TSV を貼る', getSelection().toString(), 80);
const out = el('div', 'overflow:auto;max-height:50vh;margin-top:6px');
let rows = [];
const parse = t => {
  const sep = t.includes('\t') ? '\t' : ',';
  const all = [[]];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (t[i + 1] === '"') cell += t[++i];
      else quoted = false;
    } else if (c === '"' && !cell) quoted = true;
    else if (c === sep || c === '\n') {
      all[all.length - 1].push(cell);
      cell = '';
      if (c === '\n') all.push([]);
    } else if (c !== '\r') cell += c;
  }
  all[all.length - 1].push(cell);
  return all.filter(r => r.some(x => x));
};
const run = () => {
  rows = parse(input.value);
  const table = el('table', 'border-collapse:collapse;font-size:12px');
  rows.slice(0, 300).forEach((r, i) => {
    const tr = el('tr');
    r.forEach(v => tr.append(el('td', 'border:1px solid #999;padding:1px 6px;white-space:pre' + (i ? '' : ';background:#eee;font-weight:bold'), v)));
    table.append(tr);
  });
  out.replaceChildren(el('div', '', rows.length + ' 行'), table);
};
input.addEventListener('input', run);
run();
p.body.append(input, out, copyButton('表計算に貼る形でコピー', () => rows.map(r => r.map(v => v.replace(/[\t\n]/g, ' ')).join('\t')).join('\n')));
