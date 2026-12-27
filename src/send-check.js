// @name 送信前チェック
// @category セキュリティ
// @desc 入力欄にカード番号・マイナンバー・API キーらしい文字があると知らせる（何も送らない。もう一度押すと終了）
function detect(raw) {
  const s = raw.normalize('NFKC');
  const found = [];
  // カード番号は検査用の数字（Luhn）が合うものだけ
  const luhn = d => [...d].reverse().reduce((sum, c, i) => sum + (i % 2 ? (c * 2 > 9 ? c * 2 - 9 : c * 2) : +c), 0) % 10 === 0;
  // マイナンバーは12桁の最後の検査用数字が合うものだけ
  const myNumber = d => {
    const r = [...d.slice(0, 11)].reverse().reduce((sum, c, i) => sum + c * (i < 6 ? i + 2 : i - 4), 0) % 11;
    return (r <= 1 ? 0 : 11 - r) === +d[11];
  };
  for (const m of s.matchAll(/(?<![\d-])\d(?:[ -]?\d){11,18}(?![\d-])/g)) {
    const d = m[0].replace(/\D/g, '');
    if (d.length === 12 && myNumber(d) && !/^(\d)\1+$/.test(d)) found.push('マイナンバー');
    else if (d.length >= 13 && d.length <= 19 && /^[2-6]/.test(d) && luhn(d)) found.push('カード番号');
  }
  if (/\b(sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{36,}|github_pat_\w{40,}|AIza[0-9A-Za-z_-]{35}|xox[abprs]-[0-9A-Za-z-]{10,})/.test(s)) found.push('API キー');
  if (/\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{10,}/.test(s)) found.push('認証トークン');
  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(s)) found.push('秘密鍵');
  if (/(パスワード|password|passwd|pwd)\s*(は|[:=])\s*\S{4,}/i.test(s)) found.push('パスワードの書き込み');
  return [...new Set(found)];
}

// ---- 実行
const s = session('sendcheck');
if (!s) return;
const badge = el('div', 'position:fixed;right:16px;bottom:16px;max-width:360px;border-radius:8px;padding:8px 14px;font:bold 14px/1.6 sans-serif;pointer-events:none');
s.root.append(badge);
const marked = new Map();
const hits = new Map();
const isField = f => f && (f.tagName === 'TEXTAREA' || (f.tagName === 'INPUT' && /^(text|search|email|tel|url|number)$/.test(f.type)) || f.isContentEditable);
const draw = () => {
  const all = [...new Set([...hits.values()].flat())];
  badge.textContent = all.length ? '⚠ 送る前に確認：' + all.join('、') + ' らしい文字があります' : '送信前チェック中：気になる文字はありません';
  badge.style.background = all.length ? '#c62828' : 'rgba(0,0,0,.8)';
  badge.style.color = '#fff';
};
const check = f => {
  const found = detect(f.isContentEditable ? f.innerText : f.value);
  if (found.length) {
    hits.set(f, found);
    if (!marked.has(f)) marked.set(f, restyle(f, { outline: '3px solid #d32f2f' }));
  } else {
    hits.delete(f);
    if (marked.has(f)) {
      marked.get(f)();
      marked.delete(f);
    }
  }
};
const onInput = e => {
  let f = e.composedPath()[0];
  // 編集できる領域では、いちばん外側をまとめて調べる
  while (f && f.isContentEditable && f.parentElement && f.parentElement.isContentEditable) f = f.parentElement;
  if (!isField(f)) return;
  check(f);
  draw();
};
addEventListener('input', onInput, true);
s.onStop(() => {
  removeEventListener('input', onInput, true);
  marked.forEach(undo => undo());
});
for (const f of document.querySelectorAll('input,textarea,[contenteditable="true"],[contenteditable=""]')) if (isField(f)) check(f);
draw();
