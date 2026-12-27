// @name 墨塗り
// @category 画面の片付け
// @desc クリックした部分や選択した文字を黒く塗る（Z で戻す、Esc で終了。見た目だけの加工）
const undo = [];
const BLACK = { background: '#000', color: '#000', '-webkit-text-fill-color': '#000', 'text-shadow': 'none' };
const running = window.__bmPick && window.__bmPick.name === 'blackout';
const sel = getSelection();
// 文字を選んでから押した場合は、その文字を塗る
if (!running && sel.rangeCount && !sel.isCollapsed) {
  const range = sel.getRangeAt(0);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  for (let n; (n = walker.nextNode());) {
    if (range.intersectsNode(n) && !n.parentElement.closest('script,style,textarea,select')) nodes.push(n);
  }
  const spans = [];
  const { startContainer, startOffset, endContainer, endOffset } = range;
  for (let node of nodes) {
    const from = node === startContainer ? startOffset : 0;
    const to = node === endContainer ? endOffset : node.length;
    if (to <= from || !node.nodeValue.slice(from, to).trim()) continue;
    if (to < node.length) node.splitText(to);
    if (from) node = node.splitText(from);
    const span = el('span');
    restyle(span, BLACK);
    node.replaceWith(span);
    span.append(node);
    spans.push(span);
  }
  sel.removeAllRanges();
  if (spans.length) undo.push(() => spans.forEach(s => s.replaceWith(...s.childNodes)));
}
// 中の画像や文字まで黒くするため、背景を黒にした上で全体の明るさを 0 にする
picker('blackout', 'クリックで黒く塗る', node => restyle(node, { ...BLACK, filter: 'brightness(0)' }), undo);
