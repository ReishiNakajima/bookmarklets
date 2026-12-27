// @name 正規表現を試す
// @category 開発・調査
// @desc 正規表現に当たる部分と、かっこの中身を確かめる
const p = panel('regex', '正規表現を試す', 440);
if (!p) return;
const re = field('例 (\\d+)円', '');
const flags = field('フラグ', 'g', '70px');
for (const f of [re, flags]) f.addEventListener('keydown', e => e.stopPropagation());
const input = area('調べる文章', getSelection().toString(), 100);
const out = el('div', 'font:12px monospace;white-space:pre-wrap;word-break:break-all;max-height:35vh;overflow:auto');
const run = () => {
  if (!re.value) {
    out.textContent = '';
    return;
  }
  try {
    const f = flags.value.includes('g') ? flags.value : flags.value + 'g';
    const list = [...input.value.matchAll(new RegExp(re.value, f))].slice(0, 100);
    out.textContent = list.length + ' 件\n' + list.map(m => m[0] + (m.length > 1 ? '　→　' + m.slice(1).join(' | ') : '')).join('\n');
  } catch (e) {
    out.textContent = e.message;
  }
};
for (const x of [re, flags, input]) x.addEventListener('input', run);
p.body.append(re, flags, input, out);
