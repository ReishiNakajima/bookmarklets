// @name 入力欄の文字数
// @category 文章の仕事
// @desc 書いている欄の文字数を隅に出し続ける（もう一度押すと終了）
const s = session('count');
if (!s) return;
const badge = el('div', 'position:fixed;right:16px;bottom:16px;background:rgba(0,0,0,.85);color:#fff;border-radius:8px;padding:6px 14px;font:14px/1.6 sans-serif;pointer-events:none', '入力欄をクリックしてください');
s.root.append(badge);
const update = e => {
  const f = e.composedPath()[0];
  if (!f || !(f.tagName === 'TEXTAREA' || f.tagName === 'INPUT' || f.isContentEditable) || f.type === 'password') return;
  const text = f.isContentEditable ? f.innerText.replace(/\n$/, '') : f.value;
  const all = [...text.replace(/\n/g, '')].length;
  const solid = [...text.replace(/\s/g, '')].length;
  badge.textContent = all + ' 字（空白を除くと ' + solid + ' 字）' + (f.maxLength > 0 ? ' ／ 上限 ' + f.maxLength : '');
};
for (const type of ['focusin', 'input', 'keyup']) addEventListener(type, update, true);
s.onStop(() => {
  for (const type of ['focusin', 'input', 'keyup']) removeEventListener(type, update, true);
});
if (document.activeElement) update({ composedPath: () => [document.activeElement] });
