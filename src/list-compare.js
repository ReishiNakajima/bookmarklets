// @name リストの突き合わせ
// @category 仕事・表と入力
// @desc 2つの名簿や番号一覧から、片方だけ・両方を出す
const p = panel('compare', 'リストの突き合わせ', 460);
if (!p) return;
const a = area('A（1行1件）', getSelection().toString(), 110);
const b = area('B（1行1件）', '', 110);
const out = el('div', 'margin-top:6px');
const norm = x => x.normalize('NFKC').replace(/\s+/g, '').toLowerCase();
const run = () => {
  const list = t => t.value.split('\n').map(x => x.trim()).filter(Boolean);
  const A = list(a);
  const B = list(b);
  const sa = new Set(A.map(norm));
  const sb = new Set(B.map(norm));
  const dup = l => l.filter((x, i) => l.findIndex(y => norm(y) === norm(x)) !== i);
  out.replaceChildren(...[['Aだけ', A.filter(x => !sb.has(norm(x)))], ['Bだけ', B.filter(x => !sa.has(norm(x)))], ['両方', A.filter(x => sb.has(norm(x)))], ['Aの中の重複', dup(A)], ['Bの中の重複', dup(B)]].map(([name, l]) => {
    const row = el('div', '', name + '：' + l.length + ' 件 ');
    if (l.length) row.append(copyButton('コピー', () => l.join('\n')), el('div', 'font-size:12px;max-height:60px;overflow:auto;white-space:pre-line', l.join('\n')));
    return row;
  }));
};
a.addEventListener('input', run);
b.addEventListener('input', run);
run();
p.body.append(a, b, out);
