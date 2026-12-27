// @name スポットライト
// @category 仕事・時短
// @desc 画面共有で、マウスの周りだけを明るくする
const s = session('spot');
if (!s) return;
const veil = el('div', 'position:fixed;inset:0;pointer-events:none');
const move = e => { veil.style.background = 'radial-gradient(circle 110px at ' + e.clientX + 'px ' + e.clientY + 'px,transparent 0,transparent 100%,rgba(0,0,0,.65) 100%),radial-gradient(circle at ' + e.clientX + 'px ' + e.clientY + 'px,transparent 110px,rgba(0,0,0,.6) 140px)'; };
s.root.append(veil);
addEventListener('pointermove', move, true);
s.onStop(() => removeEventListener('pointermove', move, true));
toast('もう一度押すか Esc で終了');
