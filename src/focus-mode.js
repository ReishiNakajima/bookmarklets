// @name 本文だけ照らす
// @category 画面の片付け
// @desc 本文以外を薄くする。もう一度押すと戻る
const s = session('focus');
if (!s) return;
for (let node = mainNode(); node && node !== document.body; node = node.parentElement) {
  for (const sib of node.parentElement.children) {
    if (sib === node || sib === s.host || /^(SCRIPT|STYLE)$/.test(sib.tagName)) continue;
    s.onStop(restyle(sib, { opacity: '0.08' }));
  }
}
toast('もう一度押すか Esc で戻ります');
