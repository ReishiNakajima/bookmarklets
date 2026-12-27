// @name 小窓再生（PiP）
// @category 画像・動画
// @desc ページ内で一番大きい動画を小窓に出す（もう一度押すと戻す）
if (document.pictureInPictureElement) {
  await document.exitPictureInPicture();
  return;
}
const area = v => {
  const r = v.getBoundingClientRect();
  return r.width * r.height;
};
const video = [...document.querySelectorAll('video')].filter(v => v.readyState > 0).sort((a, b) => area(b) - area(a))[0];
if (!video) {
  toast('小窓に出せる動画がありません\n（再生を始めてから押すと出ることがあります。別サイトの埋め込みは不可）');
  return;
}
try {
  video.disablePictureInPicture = false;
  await video.requestPictureInPicture();
} catch (e) {
  toast('小窓にできませんでした：' + e.message);
}
