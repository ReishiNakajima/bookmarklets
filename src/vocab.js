// @name 単語帳
// @category 勉強・語学
// @desc 選んだ語と意味をためて、めくって覚える（そのサイトに保存）
const sel = getSelection().toString().trim().slice(0, 60);
const p = panel('vocab', '単語帳', 340);
if (!p) return;
const read = () => JSON.parse(localStorage.getItem('bm-vocab') || '[]');
const word = field('語', sel);
const mean = field('意味', '');
for (const f of [word, mean]) f.addEventListener('keydown', e => e.stopPropagation());
const card = el('div', 'font:bold 22px sans-serif;text-align:center;cursor:pointer;border:1px solid #888;border-radius:8px;padding:16px;margin-top:8px', 'めくって覚える');
let cur = null;
let back = false;
card.addEventListener('click', () => {
  const list = read();
  if (!list.length) return;
  if (cur && !back) {
    back = true;
    card.textContent = cur[1] || '（意味なし）';
  } else {
    cur = list[Math.floor(Math.random() * list.length)];
    back = false;
    card.textContent = cur[0];
  }
});
const info = el('div', 'font-size:12px;color:#666', read().length + ' 語');
p.body.append(word, mean, button('追加', () => {
  if (!word.value) return;
  localStorage.setItem('bm-vocab', JSON.stringify(read().concat([[word.value, mean.value]])));
  info.textContent = read().length + ' 語';
  word.value = mean.value = '';
}), copyButton('全部コピー', () => read().map(x => x.join('\t')).join('\n')), card, info);
