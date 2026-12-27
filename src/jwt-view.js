// @name JWTの中身
// @category 開発・変換
// @desc JWTのヘッダーと内容を読む（外部に送らない・署名は検証しない）
const p = panel('jwt', 'JWTの中身', 440);
if (!p) return;
const input = area('eyJ… を貼る', getSelection().toString().trim(), 70);
const out = el('pre', 'margin:6px 0 0;max-height:45vh;overflow:auto;background:#f4f4f4;padding:6px;font:12px/1.5 monospace;white-space:pre-wrap;word-break:break-all');
const part = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
const run = () => {
  const [h, b] = input.value.trim().split('.');
  if (!b) {
    out.textContent = '';
    return;
  }
  try {
    const body = part(b);
    const times = ['iat', 'nbf', 'exp'].filter(k => body[k]).map(k => k + '：' + new Date(body[k] * 1000).toLocaleString('ja-JP'));
    if (body.exp) times.push(body.exp * 1000 < Date.now() ? '期限切れです' : '期限内です');
    out.textContent = JSON.stringify(part(h), null, 2) + '\n' + JSON.stringify(body, null, 2) + (times.length ? '\n\n' + times.join('\n') : '') + '\n（署名は検証していません）';
  } catch (e) {
    out.textContent = 'JWT として読めません';
  }
};
input.addEventListener('input', run);
run();
p.body.append(input, out);
