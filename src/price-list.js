// @name 値段の抜き出し
// @category 買い物
// @desc ページの値段を安い順に並べ、クリックで場所へ移動
const items = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
for (let e; (e = walker.nextNode());) {
  const own = e.textContent.replace(/\s/g, '');
  if (own.length > 20 || e.children.length > 3) continue;
  const m = own.match(/[¥￥]([\d,]+)|([\d,]+)円/);
  if (!m || !e.offsetParent || [...e.children].some(c => /[¥￥][\d,]+|[\d,]+円/.test(c.textContent.replace(/\s/g, '')))) continue;
  items.push({ e, v: +(m[1] || m[2]).replace(/,/g, ''), t: own });
}
if (!items.length) return toast('値段が見つかりません');
const p = panel('prices', '値段（安い順）', 280);
if (!p) return;
for (const x of items.sort((a, b) => a.v - b.v).slice(0, 100)) {
  const row = el('div', 'cursor:pointer;border-bottom:1px solid #ddd', x.t);
  row.addEventListener('click', () => {
    x.e.scrollIntoView({ block: 'center' });
    p.onStop(restyle(x.e, { outline: '3px solid #e53935' }));
  });
  p.body.append(row);
}
