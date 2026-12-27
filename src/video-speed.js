// @name 動画の速度
// @category 画像・動画
// @desc 0.5〜3倍速と10秒送り
const videos = [...document.querySelectorAll('video')];
if (!videos.length) return toast('動画がありません');
const p = panel('speed', '動画の速度', 260);
if (!p) return;
const label = el('div', '', '現在 ' + videos[0].playbackRate + ' 倍');
for (const r of [0.5, 1, 1.25, 1.5, 1.75, 2, 2.5, 3]) p.body.append(button(r + 'x', () => {
  videos.forEach(v => { v.playbackRate = r; });
  label.textContent = '現在 ' + r + ' 倍';
}));
p.body.append(button('−10秒', () => videos.forEach(v => { v.currentTime -= 10; })), button('＋10秒', () => videos.forEach(v => { v.currentTime += 10; })), label);
