// @name 読書定規
// @category 読みやすく
// @desc マウスの行だけ明るくして、ほかを薄暗くする
const s = session('ruler');
if (!s) return;
const top = el('div', 'position:fixed;left:0;right:0;top:0;height:0;background:rgba(0,0,0,.5);pointer-events:none');
const bottom = el('div', 'position:fixed;left:0;right:0;bottom:0;top:100%;background:rgba(0,0,0,.5);pointer-events:none');
s.root.append(top, bottom);
const move = e => {
  top.style.height = Math.max(0, e.clientY - 24) + 'px';
  bottom.style.top = e.clientY + 24 + 'px';
};
addEventListener('pointermove', move, true);
s.onStop(() => removeEventListener('pointermove', move, true));
toast('もう一度押すか Esc で終了');
