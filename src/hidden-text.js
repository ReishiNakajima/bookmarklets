// @name 隠し文字あぶり出し
// @category セキュリティ
// @desc 非表示・極小・背景と同じ色などで見えにくい文章を一覧にする（もう一度押すと閉じる）
const s = session('hidden');
if (!s) return;
// お金や契約、指示の書き換えに関わる語がある文は、先に出して ★ を付ける
const KEY = /解約|退会|自動更新|自動継続|定期|手数料|違約金|返金|返品|別途|税別|追加料金|免責|同意|第三者|ignore (all |previous |the )|これまでの指示/i;
const rgb = c => (c.match(/[\d.]+/g) || []).map(Number);
const lum = ([r, g, b]) => [r, g, b].reduce((sum, v, i) => {
  const x = v / 255;
  return sum + [0.2126, 0.7152, 0.0722][i] * (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
}, 0);
// 背景色。画像の上などで分からないときは null
const background = node => {
  for (let e = node; e; e = e.parentElement) {
    const st = getComputedStyle(e);
    if (st.backgroundImage !== 'none') return null;
    const c = rgb(st.backgroundColor);
    if (c.length && (c.length < 4 || c[3] > 0.5)) return c;
  }
  return [255, 255, 255];
};
const reason = node => {
  const st = getComputedStyle(node);
  if (!node.getClientRects().length) return ['非表示', 3];
  if (st.visibility !== 'visible') return ['非表示', 3];
  for (let e = node; e; e = e.parentElement) if (+getComputedStyle(e).opacity < 0.15) return ['透明', 1];
  if (parseFloat(st.fontSize) < 9) return ['極小の文字（' + Math.round(parseFloat(st.fontSize)) + 'px）', 0];
  const r = node.getBoundingClientRect();
  if (r.right + scrollX < 0 || r.bottom + scrollY < 0 || (r.width <= 1 && r.height <= 1)) return ['画面の外や1点に押し込み', 2];
  const bg = background(node);
  const fg = rgb(st.color);
  if (fg.length === 4 && fg[3] < 0.2) return ['透明な色', 1];
  if (bg) {
    const a = lum(fg);
    const b = lum(bg);
    if ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) < 1.6) return ['背景とほぼ同じ色', 0];
  }
  return null;
};
const items = [];
const seen = new Set();
for (const node of document.body.querySelectorAll('*')) {
  if (node.closest('script,style,noscript,template,svg,select')) continue;
  const text = [...node.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join('').replace(/\s+/g, ' ').trim();
  if (text.length < 4 || seen.has(text)) continue;
  const why = reason(node);
  if (!why) continue;
  seen.add(text);
  items.push({ node, text, label: why[0], rank: why[1], key: KEY.test(text) });
}
items.sort((a, b) => b.key - a.key || a.rank - b.rank);
const panel = el('div', 'position:fixed;right:16px;top:16px;width:420px;max-height:85vh;overflow:auto;box-sizing:border-box;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:12px 14px;font:13px/1.7 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
panel.append(el('div', 'font-weight:bold', '見えにくい文章 ' + items.length + ' 件'), el('div', 'font-size:12px;color:#666', 'メニューや読み上げ用の文など、普通の理由で隠れているものも含まれます。'));
for (const item of items.slice(0, 100)) {
  const row = el('div', 'border-top:1px solid #eee;padding:4px 0;word-break:break-all');
  row.append(el('span', 'color:#c62828', (item.key ? '★ ' : '') + item.label + '　'), item.text.slice(0, 300));
  // 画面に場所があるものは、クリックでそこを示す
  if (item.node.getClientRects().length) {
    row.style.cursor = 'pointer';
    row.addEventListener('click', () => {
      item.node.scrollIntoView({ block: 'center' });
      const undo = restyle(item.node, { outline: '3px solid #d32f2f', background: '#fff176', color: '#000', opacity: '1', visibility: 'visible' });
      setTimeout(undo, 3000);
    });
  }
  panel.append(row);
}
panel.append(button('コピー', async () => {
  await copy(items.map(i => i.label + '\t' + i.text).join('\n'));
  toast('一覧をコピーしました');
}), button('閉じる', s.stop));
s.root.append(panel);
