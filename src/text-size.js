// @name 文字の大きさ
// @category 読みやすく
// @desc ＋／−で文字だけ大きく・小さくする
const p = panel('textsize', '文字の大きさ', 220);
if (!p) return;
const items = [...document.body.querySelectorAll('p,li,dd,dt,td,th,a,span,h1,h2,h3,h4,h5,h6,blockquote,label,div')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())).map(e => ({ e, size: parseFloat(getComputedStyle(e).fontSize), before: e.getAttribute('style') }));
let rate = 1;
const label = el('b', 'margin-left:8px', '100%');
const set = r => {
  rate = Math.max(0.6, Math.min(2.4, r));
  for (const x of items) {
    x.e.style.setProperty('font-size', x.size * rate + 'px', 'important');
    x.e.style.setProperty('line-height', '1.6', 'important');
  }
  label.textContent = Math.round(rate * 100) + '%';
};
p.body.append(button('−', () => set(rate - 0.1)), button('＋', () => set(rate + 0.1)), label);
p.onStop(() => items.forEach(x => x.before === null ? x.e.removeAttribute('style') : x.e.setAttribute('style', x.before)));
