// @name フォームの送り先
// @category セキュリティ
// @desc 入力欄の送り先と、隠し項目を一覧にする（値は読まない）
const forms = [...document.forms];
const p = panel('formcheck', 'フォーム（' + forms.length + '）', 420);
if (!p) return;
forms.forEach((f, i) => {
  const url = new URL(f.getAttribute('action') || location.href, location.href);
  const outside = baseDomain(url.hostname) !== baseDomain(location.hostname);
  const fields = [...f.elements].filter(e => e.name);
  const hidden = fields.filter(e => e.type === 'hidden').map(e => e.name);
  const checked = fields.filter(e => e.type === 'checkbox' && e.defaultChecked).map(e => (e.labels[0] && e.labels[0].textContent.trim()) || e.name);
  const box = el('div', 'border-bottom:1px solid #ccc;padding:4px 0;word-break:break-all');
  box.append(el('div', 'font-weight:bold;color:' + (outside || url.protocol === 'http:' ? '#c62828' : '#000'), (i + 1) + '：' + url.hostname + (outside ? '（別のサイト）' : '') + (url.protocol === 'http:' ? '（暗号化なし）' : '')));
  box.append(el('div', 'font-size:12px', '項目 ' + fields.length + '・隠し項目 ' + hidden.length + (hidden.length ? '：' + hidden.slice(0, 12).join(', ') : '')));
  if (checked.length) box.append(el('div', 'font-size:12px;color:#c62828', '最初からチェック済み：' + checked.join(' ／ ').slice(0, 200)));
  p.body.append(box);
});
if (!forms.length) p.body.append(el('div', '', 'form はありません'));
