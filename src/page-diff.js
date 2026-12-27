// @name 前回との違い
// @category あとで読む
// @desc 前に押したときから増えた・書き変わった部分に色を付ける（初回は記録だけ）
if (window.__bmDiffStop) {
  window.__bmDiffStop();
  return;
}
const KEY = 'bm-diff:' + location.pathname + location.search;
const hash = s => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};
// 子に同じ種類の要素がないものを、比べる単位にする
const SEL = 'h1,h2,h3,h4,h5,p,li,td,th,dt,dd,blockquote,pre';
const blocks = [...document.body.querySelectorAll(SEL)]
  .filter(e => !e.querySelector(SEL))
  .map(node => ({ node, key: node.textContent.replace(/\s+/g, ' ').trim() }))
  .filter(b => b.key)
  .map(b => ({ node: b.node, key: hash(b.key) }));
let old = null;
try {
  old = JSON.parse(localStorage.getItem(KEY));
} catch (e) {}
try {
  localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), keys: blocks.map(b => b.key) }));
} catch (e) {
  toast('このページでは記録を保存できません');
  return;
}
if (!old) {
  toast('今の内容を記録しました\n次に押すと、違う部分に色を付けます');
  return;
}
const before = new Set(old.keys);
const current = new Set(blocks.map(b => b.key));
const changed = blocks.filter(b => !before.has(b.key));
const removed = old.keys.filter(k => !current.has(k)).length;
const date = new Date(old.at).toLocaleString('ja-JP');
if (!changed.length) {
  toast(date + ' から増えた部分はありません' + (removed ? '\n消えた部分：' + removed + ' か所' : ''));
  return;
}
const undo = changed.map(b => restyle(b.node, { background: '#fff176', color: '#000', outline: '2px solid #f9a825' }));
changed[0].node.scrollIntoView({ block: 'center' });
toast(date + ' との違い\n増えた・変わった：' + changed.length + ' か所\n消えた・変わる前：' + removed + ' か所\nもう一度押すと色を消します');
window.__bmDiffStop = () => {
  undo.forEach(f => f());
  delete window.__bmDiffStop;
};
