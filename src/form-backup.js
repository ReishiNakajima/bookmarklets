// @name 入力の退避と復元
// @category 仕事・表と入力
// @desc 書きかけのフォームを保存し、消えたら戻す（このブラウザ内。パスワードやカードは除く）
const fields = [...document.querySelectorAll('input,textarea,select,[contenteditable=true]')].filter(e => !/password|hidden|file|submit|button/.test(e.type) && !/card|cc-|cvc|cvv|passw|暗証/i.test(e.name + e.id + (e.autocomplete || '')));
if (!fields.length) return toast('入力欄がありません');
const key = 'bm-form:' + location.pathname;
const p = panel('formbackup', '入力の退避と復元', 280);
if (!p) return;
const saved = JSON.parse(localStorage.getItem(key) || 'null');
const info = el('div', 'font-size:12px', saved ? '保存：' + new Date(saved.at).toLocaleString('ja-JP') : 'まだ保存がありません');
const get = e => e.isContentEditable ? e.innerText : /checkbox|radio/.test(e.type) ? e.checked : e.value;
p.body.append(info, button('今の内容を保存', () => {
  localStorage.setItem(key, JSON.stringify({ at: Date.now(), v: fields.map(get) }));
  toast('保存しました');
  p.stop();
}), button('復元', () => {
  const data = JSON.parse(localStorage.getItem(key) || 'null');
  if (!data) return toast('保存がありません');
  fields.forEach((e, i) => {
    const v = data.v[i];
    if (v === undefined) return;
    if (e.isContentEditable) e.innerText = v;
    else if (typeof v === 'boolean') e.checked = v;
    else e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true }));
  });
  toast('復元しました');
}), button('保存を消す', () => {
  localStorage.removeItem(key);
  info.textContent = '消しました';
}));
