// @name 黒塗り公文書
// @category あそび
// @desc 文章をランダムに墨塗りして「部分開示」の判子を押す（もう一度押すと戻る）
if (window.__bmSecretStop) {
  window.__bmSecretStop();
  return;
}
// 読点・句点・空白で区切った単位を、4割の確率で塗る
const { spans, unwrap } = wrapText(/[^、。，．,.！？!?\s]+|[、。，．,.！？!?\s]+/g, false);
const BLACK = { background: '#000', color: '#000', '-webkit-text-fill-color': '#000', 'text-shadow': 'none' };
for (const s of spans) {
  if (s.textContent.length > 1 && Math.random() < 0.4) restyle(s, BLACK);
}
const undo = [...document.images].filter(i => i.width > 60 && Math.random() < 0.3).map(i => restyle(i, { filter: 'brightness(0)', background: '#000' }));
const { host, root } = overlay();
const stamp = el('div', 'position:fixed;right:32px;top:32px;transform:rotate(-12deg);border:4px double #d32f2f;border-radius:8px;color:#d32f2f;background:rgba(255,255,255,.85);padding:6px 18px;font:bold 34px/1.4 serif;letter-spacing:.2em;pointer-events:none;text-align:center', '部分開示');
stamp.append(el('div', 'font-size:12px;letter-spacing:0', '黒塗り部分は不開示情報です'));
root.append(stamp);
window.__bmSecretStop = () => {
  unwrap();
  undo.forEach(f => f());
  host.remove();
  delete window.__bmSecretStop;
};
