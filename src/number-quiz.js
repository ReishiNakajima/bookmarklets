// @name 数字当てクイズ
// @category 読み解く
// @desc 本文の数字を伏せる。予想してからクリックで開く（もう一度押すか Esc で終了）
const s = session('numquiz');
if (!s) return;
const main = mainNode();
const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
const nodes = [];
for (let n; (n = walker.nextNode());) {
  if (!n.parentElement.closest('script,style,noscript,textarea,select')) nodes.push(n);
}
const spans = [];
let opened = 0;
const bar = el('div', 'position:fixed;left:50%;top:8px;transform:translateX(-50%);white-space:nowrap;background:rgba(0,0,0,.85);color:#fff;padding:6px 12px;border-radius:6px;font:13px/1.6 sans-serif');
const show = () => {
  bar.textContent = '開いた数字 ' + opened + ' / ' + spans.length + ' ／ Esc：終了';
};
for (const node of nodes) {
  for (const m of [...node.nodeValue.matchAll(/[0-9０-９]+(?:[,.，．][0-9０-９]+)*/g)].reverse()) {
    node.splitText(m.index + m[0].length);
    const part = node.splitText(m.index);
    const span = el('span', 'background:#1a237e;color:transparent;-webkit-text-fill-color:transparent;text-shadow:none;border-radius:3px;padding:0 2px;cursor:pointer');
    part.replaceWith(span);
    span.append(part);
    let closed = true;
    span.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      if (!closed) return;
      closed = false;
      span.style.cssText = 'background:#fff59d;color:#000;border-radius:3px;padding:0 2px';
      opened++;
      show();
    }, true);
    spans.push(span);
  }
}
if (!spans.length) {
  s.stop();
  toast('本文に数字がありません');
  return;
}
show();
s.root.append(bar);
s.onStop(() => {
  for (const span of spans) {
    const p = span.parentNode;
    if (!p) continue;
    span.replaceWith(...span.childNodes);
    p.normalize();
  }
});
