// @name 旅のメモ帳
// @category 旅行・おでかけ
// @desc 行きたい場所を1クリックでためて、まとめてコピー（そのサイトに保存）
const p = panel('tripmemo', '旅のメモ帳', 360);
if (!p) return;
const a = area('行きたい場所など', localStorage.getItem('bm-trip') || '', 180);
const save = () => localStorage.setItem('bm-trip', a.value);
a.addEventListener('input', save);
p.body.append(a, button('このページを足す', () => {
  const sel = getSelection().toString().trim();
  a.value += (a.value ? '\n' : '') + '・' + (sel || document.title) + ' ' + location.href;
  save();
}), copyButton('コピー', () => a.value));
