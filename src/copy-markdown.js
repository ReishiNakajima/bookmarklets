// @name 選択をMarkdownで
// @category コピー
// @desc 選んだ範囲を見出し・箇条書き・リンクを残してコピー
const sel = getSelection();
if (!sel.rangeCount || sel.isCollapsed) return toast('コピーする範囲を選んでから押してください');
const walk = n => {
  if (n.nodeType === 3) return n.nodeValue.replace(/\s+/g, ' ');
  if (n.nodeType !== 1 && n.nodeType !== 11) return '';
  const tag = n.nodeName;
  if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(tag)) return '';
  const inner = [...n.childNodes].map(walk).join('');
  if (/^H[1-6]$/.test(tag)) return '\n\n' + '#'.repeat(+tag[1]) + ' ' + inner.trim() + '\n\n';
  if (tag === 'LI') return '\n- ' + inner.trim();
  if (tag === 'A' && n.href && inner.trim()) return '[' + inner.trim() + '](' + n.href + ')';
  if (/^(B|STRONG)$/.test(tag) && inner.trim()) return '**' + inner.trim() + '**';
  if (tag === 'BR') return '\n';
  if (tag === 'PRE') return '\n\n```\n' + n.textContent + '\n```\n\n';
  if (/^(P|DIV|UL|OL|SECTION|ARTICLE|TABLE|TR|BLOCKQUOTE)$/.test(tag)) return '\n\n' + inner + '\n\n';
  return inner;
};
const md = walk(sel.getRangeAt(0).cloneContents()).replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+(?=[^-\s])/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
await copy(md);
toast('Markdown でコピーしました（' + md.length + ' 字）');
