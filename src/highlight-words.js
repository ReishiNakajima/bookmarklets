// @name ページ内マーカー
// @category 読み解く
// @desc 空白で区切った複数の語を色分けして強調し、件数を表示（もう一度押すと解除）
if (window.__bmMarkStop) {
  window.__bmMarkStop();
  return;
}
const input = prompt('強調する語（空白で区切って複数）', getSelection().toString().trim());
const seen = new Set();
const words = (input || '').split(/\s+/).filter(w => w && !seen.has(w.toLowerCase()) && seen.add(w.toLowerCase()));
if (!words.length) return;

const colors = ['#ffe45c', '#9be8a8', '#9ed3ff', '#ffb3c8', '#d8b8ff', '#ffc27a'];
const counts = words.map(() => 0);
const quote = w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// 長い語を先に並べ、短い語に食われないようにする
const re = new RegExp([...words].sort((a, b) => b.length - a.length).map(quote).join('|'), 'gi');
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const nodes = [];
for (let n; (n = walker.nextNode());) {
  const p = n.parentElement;
  if (p && !p.closest('script,style,noscript,textarea,select,svg') && !p.isContentEditable) nodes.push(n);
}
const marks = [];
for (const node of nodes) {
  const s = node.nodeValue;
  const hits = [...s.matchAll(re)];
  if (!hits.length) continue;
  const frag = document.createDocumentFragment();
  let at = 0;
  for (const m of hits) {
    const i = words.findIndex(w => w.toLowerCase() === m[0].toLowerCase());
    const mark = el('mark', 'background:' + colors[i % colors.length] + ';color:#000;padding:0', m[0]);
    frag.append(s.slice(at, m.index), mark);
    at = m.index + m[0].length;
    counts[i]++;
    marks.push(mark);
  }
  frag.append(s.slice(at));
  node.replaceWith(frag);
}

const { host, root } = overlay();
const panel = el('div', 'position:fixed;right:16px;bottom:16px;background:#fff;color:#000;border:1px solid #888;border-radius:8px;padding:8px 12px;font:13px/1.8 sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.3);max-height:50vh;overflow:auto');
words.forEach((w, i) => {
  const row = el('div');
  row.append(el('span', 'background:' + colors[i % colors.length] + ';padding:1px 6px', w), ' ' + counts[i] + ' 件');
  panel.append(row);
});
const close = el('button', 'margin-top:4px;cursor:pointer', '解除');
panel.append(close);
root.append(panel);

const stop = () => {
  for (const m of marks) {
    const p = m.parentNode;
    if (!p) continue;
    m.replaceWith(m.textContent);
    p.normalize();
  }
  host.remove();
  delete window.__bmMarkStop;
};
close.addEventListener('click', stop);
window.__bmMarkStop = stop;
