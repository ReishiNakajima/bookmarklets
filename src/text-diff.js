// @name 2つの文を比べる
// @category 文章の仕事
// @desc 2つの文章の違う行を色で出す
const p = panel('textdiff', '2つの文を比べる', 480);
if (!p) return;
const make = ph => {
  const a = el('textarea', 'width:49%;height:120px;box-sizing:border-box;border:1px solid #888;background:#fff;color:#000;font:12px monospace');
  a.placeholder = ph;
  return a;
};
const left = make('前の文');
const right = make('後の文');
const out = el('div', 'margin-top:6px;font:12px/1.6 monospace;white-space:pre-wrap');
const run = () => {
  const split = t => t.split(/\n|(?<=。)/).filter(x => x.trim());
  const a = split(left.value);
  const b = split(right.value);
  if (a.length * b.length > 4000000) return toast('長すぎます');
  const n = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) n[i][j] = a[i] === b[j] ? n[i + 1][j + 1] + 1 : Math.max(n[i + 1][j], n[i][j + 1]);
  const rows = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      rows.push(el('div', '', '　' + a[i]));
      i++;
      j++;
    } else if (j >= b.length || (i < a.length && n[i + 1][j] >= n[i][j + 1])) rows.push(el('div', 'background:#ffd9d9', '−' + a[i++]));
    else rows.push(el('div', 'background:#d5f5d5', '＋' + b[j++]));
  }
  out.replaceChildren(...rows);
};
left.addEventListener('input', run);
right.addEventListener('input', run);
p.body.append(left, right, out);
