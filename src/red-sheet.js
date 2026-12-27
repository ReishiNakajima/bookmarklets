// @name 赤シート
// @category 読み解く
// @desc 選んだ語をすべて隠して、クリックで答え合わせ（語を選んで押すと追加。選ばずに押すと終了）
const picked = getSelection().toString().trim();
if (window.__bm_redsheet && !picked) {
  window.__bm_redsheet();
  return;
}
const words = picked ? [picked] : (prompt('隠す語（空白で区切って複数）') || '').split(/\s+/).filter(Boolean);
if (!words.length) return;
getSelection().removeAllRanges();
// すでに動いていれば、隠す語を足す
const all = window.__bmRedWords || (window.__bmRedWords = []);
const covers = window.__bmRedCovers || (window.__bmRedCovers = []);
const set = (c, hidden) => {
  c.hidden = hidden;
  c.node.style.cssText = hidden ? 'background:#e53935;color:transparent;-webkit-text-fill-color:transparent;text-shadow:none;border-radius:3px;cursor:pointer' : 'background:#ffe0e0;color:#c62828;border-radius:3px;cursor:pointer';
};
const escape = w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let added = 0;
for (const word of words) {
  if (all.includes(word)) continue;
  all.push(word);
  const re = new RegExp(escape(word), 'gi');
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  for (let n; (n = walker.nextNode());) {
    if (!n.parentElement.closest('script,style,noscript,textarea,select,[data-bm-red]')) nodes.push(n);
  }
  for (const node of nodes) {
    for (const m of [...node.nodeValue.matchAll(re)].reverse()) {
      node.splitText(m.index + m[0].length);
      const part = node.splitText(m.index);
      const span = el('span');
      span.setAttribute('data-bm-red', '');
      part.replaceWith(span);
      span.append(part);
      const cover = { node: span };
      set(cover, true);
      span.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        set(cover, !cover.hidden);
      }, true);
      covers.push(cover);
      added++;
    }
  }
}
toast(added ? added + ' か所を隠しました' : '見つかりませんでした');
if (window.__bm_redsheet || !covers.length) return;
const s = session('redsheet');
const bar = el('div', 'position:fixed;left:16px;bottom:16px;display:flex;gap:4px');
bar.append(button('全部開く', () => covers.forEach(c => set(c, false))), button('全部隠す', () => covers.forEach(c => set(c, true))), button('終了', s.stop));
s.root.append(bar);
s.onStop(() => {
  for (const c of covers) {
    const p = c.node.parentNode;
    if (!p) continue;
    c.node.replaceWith(...c.node.childNodes);
    p.normalize();
  }
  delete window.__bmRedWords;
  delete window.__bmRedCovers;
});
