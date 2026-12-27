// @name 見出し目次
// @category 読み解く
// @desc 見出しから目次を作り、クリックで移動
const heads = [...document.querySelectorAll('h1,h2,h3,h4')].filter(h => h.offsetParent && h.textContent.trim());
if (!heads.length) return toast('見出しがありません');
const p = panel('outline', '目次（' + heads.length + '）');
if (!p) return;
for (const h of heads) {
  const a = el('div', 'cursor:pointer;color:#1a66d6;padding-left:' + (+h.tagName[1] - 1) * 14 + 'px', h.textContent.trim().replace(/\s+/g, ' '));
  a.addEventListener('click', () => h.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  p.body.append(a);
}
p.foot.append(copyButton('コピー', () => heads.map(h => '  '.repeat(+h.tagName[1] - 1) + h.textContent.trim().replace(/\s+/g, ' ')).join('\n')));
