// @name パスワードを表示
// @category セキュリティ
// @desc 入力中のパスワード欄を一時的に見えるようにする（周りの目に注意）
const s = session('showpw');
if (!s) return;
const list = [...document.querySelectorAll('input[type=password]')];
if (!list.length) {
  s.stop();
  return toast('パスワード欄がありません');
}
list.forEach(i => { i.type = 'text'; });
const hide = () => list.forEach(i => { i.type = 'password'; });
s.onStop(hide);
setTimeout(() => {
  if (window.__bm_showpw === s.stop) s.stop();
}, 15000);
toast('15秒だけ表示します（もう一度押すとすぐ隠します）');
