// @name 区間リピート
// @category 画像・動画
// @desc 動画の A 点と B 点の間をくり返す（語学向き）
const video = [...document.querySelectorAll('video')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
if (!video) return toast('動画がありません');
const p = panel('abrepeat', '区間リピート', 260);
if (!p) return;
let a = null;
let b = null;
const label = el('div', '', 'A 点 → B 点の順に押してください');
const fmt = t => t === null ? '—' : Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const show = () => { label.textContent = 'A ' + fmt(a) + ' ／ B ' + fmt(b); };
p.body.append(button('A 点', () => { a = video.currentTime; b = null; show(); }), button('B 点', () => {
  if (a === null || video.currentTime <= a) return toast('先に A 点を、後ろで B 点を押してください');
  b = video.currentTime;
  video.currentTime = a;
  show();
}), button('解除', () => { a = b = null; show(); }), label);
const onTime = () => {
  if (b !== null && video.currentTime >= b) video.currentTime = a;
};
video.addEventListener('timeupdate', onTime);
p.onStop(() => video.removeEventListener('timeupdate', onTime));
