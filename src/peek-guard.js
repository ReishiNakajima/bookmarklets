// @name のぞき見防止
// @category セキュリティ
// @desc マウスの周りだけ見えるようにして、ほかをぼかす
const s = session('peek');
if (!s) return;
const veil = el('div', 'position:fixed;inset:0;pointer-events:none;backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);background:rgba(128,128,128,.15)');
const move = e => {
  const m = 'radial-gradient(circle 130px at ' + e.clientX + 'px ' + e.clientY + 'px,transparent 60%,#000 100%)';
  veil.style.maskImage = m;
  veil.style.webkitMaskImage = m;
};
s.root.append(veil);
addEventListener('pointermove', move, true);
s.onStop(() => removeEventListener('pointermove', move, true));
toast('もう一度押すか Esc で終了');
