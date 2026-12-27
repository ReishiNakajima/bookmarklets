// @name スクショ前の自動墨塗り
// @category セキュリティ
// @desc メールアドレス・電話番号・郵便番号・カード番号らしい文字と、指定した語をまとめて黒くする
function findSecrets(raw, words) {
  // 全角の英数記号は1文字ずつ半角にする（位置は変わらない）
  const s = raw.replace(/[！-～]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  const hits = [];
  const scan = (re, ok) => {
    for (const m of s.matchAll(re)) if (!ok || ok(m[0])) hits.push([m.index, m.index + m[0].length]);
  };
  scan(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g);
  scan(/(?<![\d-])(?:\+81[- ]?|0)\d{1,4}[- (]{0,2}\d{1,4}[- )]{0,2}\d{3,4}(?![\d-])/g, t => {
    const n = t.replace(/\D/g, '').length;
    return t.startsWith('+') ? n >= 11 && n <= 12 : n >= 10 && n <= 11;
  });
  scan(/〒\s*\d{3}-?\d{4}|(?<![\d-])\d{3}-\d{4}(?![\d-])/g);
  scan(/(?<![\d-])(?:\d{4}[- ]?){3}\d{4}(?![\d-])/g);
  const lower = s.toLowerCase();
  for (const w of words) {
    for (let i = lower.indexOf(w.toLowerCase()); i >= 0; i = lower.indexOf(w.toLowerCase(), i + w.length)) hits.push([i, i + w.length]);
  }
  // 重なった範囲はまとめる
  hits.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [from, to] of hits) {
    const last = merged[merged.length - 1];
    if (last && from <= last[1]) last[1] = Math.max(last[1], to);
    else merged.push([from, to]);
  }
  return merged;
}

// ---- 実行
if (window.__bmRedactStop) {
  window.__bmRedactStop();
  return;
}
const input = prompt('ほかに塗る語があれば、空白で区切って入力（名前など。なければ空のまま OK）', '');
if (input === null) return;
const words = input.split(/\s+/).filter(Boolean);
const BLACK = { background: '#000', color: '#000', '-webkit-text-fill-color': '#000', 'text-shadow': 'none' };
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const nodes = [];
for (let n; (n = walker.nextNode());) {
  if (!n.parentElement.closest('script,style,noscript,textarea,select')) nodes.push(n);
}
const spans = [];
for (const node of nodes) {
  // 後ろから切れば、前の位置がずれない
  for (const [from, to] of findSecrets(node.nodeValue, words).reverse()) {
    node.splitText(to);
    const part = node.splitText(from);
    const span = el('span');
    restyle(span, BLACK);
    part.replaceWith(span);
    span.append(part);
    spans.push(span);
  }
}
const fields = [...document.querySelectorAll('input,textarea')].filter(i => i.type !== 'hidden' && findSecrets(i.value, words).length);
const undo = fields.map(i => restyle(i, BLACK));
const count = spans.length + fields.length;
toast(count ? count + ' か所を黒くしました\n画像の中の文字などは塗れないので、撮る前に確認してください' : '当てはまる文字は見つかりませんでした');
if (!count) return;
window.__bmRedactStop = () => {
  for (const s of spans) {
    const p = s.parentNode;
    if (!p) continue;
    s.replaceWith(...s.childNodes);
    p.normalize();
  }
  undo.forEach(f => f());
  delete window.__bmRedactStop;
};
