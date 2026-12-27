// @name ハッシュ計算
// @category 開発・変換
// @desc 文字のSHA-1・256・512を計算
if (!crypto.subtle) return toast('このページ（http）では計算できません');
const p = panel('hash', 'ハッシュ計算', 440);
if (!p) return;
const input = area('元の文字', getSelection().toString(), 70);
const out = el('div', 'font:12px monospace;word-break:break-all;margin-top:6px');
const run = async () => {
  const value = input.value;
  const rows = [];
  for (const name of ['SHA-1', 'SHA-256', 'SHA-512']) {
    const hex = [...new Uint8Array(await crypto.subtle.digest(name, new TextEncoder().encode(value)))].map(b => b.toString(16).padStart(2, '0')).join('');
    const row = el('div', 'margin-bottom:6px', name + '　' + hex);
    row.append(copyButton('コピー', () => hex));
    rows.push(row);
  }
  if (value === input.value) out.replaceChildren(...rows);
};
input.addEventListener('input', run);
p.body.append(input, out);
await run();
