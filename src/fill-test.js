// @name フォームに試験データ
// @category 開発・調査
// @desc 空の欄に架空の値を入れる（送信しない・パスワードやカードは除く）
let n = 0;
for (const e of document.querySelectorAll('input,textarea,select')) {
  if (e.disabled || e.readOnly || !e.offsetParent) continue;
  const hint = (e.name + ' ' + e.id + ' ' + e.autocomplete + ' ' + e.placeholder).toLowerCase();
  if (/passw|card|cc-|cvc|cvv|secur|口座|暗証|my.?number|マイナンバー/.test(hint) || e.type === 'password') continue;
  let v = null;
  if (e.tagName === 'SELECT') {
    const o = [...e.options].find(x => x.value);
    if (e.value || !o) continue;
    v = o.value;
  } else if (e.value) continue;
  else if (e.type === 'email' || /mail/.test(hint)) v = 'test@example.com';
  else if (e.type === 'tel' || /tel|phone|電話/.test(hint)) v = '000-0000-0000';
  else if (e.type === 'number') v = e.min || '1';
  else if (e.type === 'date') v = new Date().toISOString().slice(0, 10);
  else if (e.type === 'url') v = 'https://example.com/';
  else if (/zip|postal|郵便/.test(hint)) v = '000-0000';
  else if (/kana|カナ|フリガナ/.test(hint)) v = 'テスト タロウ';
  else if (/name|氏名|名前/.test(hint)) v = '試験 太郎';
  else if (e.type === 'text' || e.type === 'search' || e.tagName === 'TEXTAREA') v = 'テスト入力';
  if (v === null) continue;
  const proto = e.tagName === 'SELECT' ? HTMLSelectElement : e.tagName === 'TEXTAREA' ? HTMLTextAreaElement : HTMLInputElement;
  Object.getOwnPropertyDescriptor(proto.prototype, 'value').set.call(e, v);
  e.dispatchEvent(new Event('input', { bubbles: true }));
  e.dispatchEvent(new Event('change', { bubbles: true }));
  n++;
}
toast(n ? n + ' 欄に試験データを入れました（送信はしていません）' : '入れられる空の欄がありません');
