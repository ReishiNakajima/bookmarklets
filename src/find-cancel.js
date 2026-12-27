// @name 解約ページ探し
// @category セキュリティ
// @desc 解約・退会・配信停止のリンクや文を探す
const re = /解約|退会|配信停止|購読(の)?停止|アカウント(の)?削除|自動更新|キャンセル|unsubscribe|cancel|delete account/i;
const links = [...document.querySelectorAll('a[href],button')].filter(a => re.test(a.textContent + ' ' + (a.getAttribute('href') || '')));
const lines = sentences(document.body.innerText).filter(x => re.test(x)).slice(0, 30);
const p = panel('cancel', '解約まわり', 400);
if (!p) return;
p.body.append(el('b', '', 'リンク・ボタン（' + links.length + '）'));
for (const a of links.slice(0, 30)) {
  const row = el('div', 'cursor:pointer;color:#1a66d6', (a.textContent.trim() || a.getAttribute('href')).slice(0, 60));
  row.addEventListener('click', () => a.scrollIntoView({ block: 'center' }));
  p.onStop(restyle(a, { outline: '3px solid #e53935' }));
  p.body.append(row);
}
p.body.append(el('b', 'display:block;margin-top:8px', '書かれている文（' + lines.length + '）'), ...lines.map(x => el('div', 'border-bottom:1px solid #ddd', x)));
if (!links.length) {
  const q = 'https://www.google.com/search?q=' + encodeURIComponent('site:' + location.hostname + ' 解約 OR 退会');
  p.foot.append(button('サイト内を検索', () => window.open(q, '_blank', 'noopener')));
}
