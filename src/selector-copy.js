// @name CSSセレクタをコピー
// @category 開発・調査
// @desc クリックした要素のセレクタをコピー
const s = session('selector');
if (!s) return;
toast('要素をクリックするとセレクタをコピーします（Esc で終了）');
const path = e => {
  const parts = [];
  for (; e && e.nodeType === 1; e = e.parentElement) {
    if (e.id) {
      parts.unshift('#' + CSS.escape(e.id));
      break;
    }
    let part = e.tagName.toLowerCase();
    const same = e.parentElement ? [...e.parentElement.children].filter(x => x.tagName === e.tagName) : [e];
    if (same.length > 1) part += ':nth-of-type(' + (same.indexOf(e) + 1) + ')';
    parts.unshift(part);
  }
  return parts.join(' > ');
};
const onClick = async ev => {
  ev.preventDefault();
  ev.stopImmediatePropagation();
  const sel = path(ev.target);
  await copy(sel);
  toast('コピーしました\n' + sel);
};
addEventListener('click', onClick, true);
s.onStop(() => removeEventListener('click', onClick, true));
