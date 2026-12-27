// @name 動画の一コマ保存
// @category 画像・動画
// @desc 今の場面を画像で保存（保護された動画は不可）
const video = [...document.querySelectorAll('video')].filter(v => v.videoWidth).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
if (!video) return toast('再生中の動画がありません');
const c = document.createElement('canvas');
c.width = video.videoWidth;
c.height = video.videoHeight;
try {
  c.getContext('2d').drawImage(video, 0, 0);
  const a = document.createElement('a');
  a.href = c.toDataURL('image/png');
  a.download = 'frame-' + Math.floor(video.currentTime) + 's.png';
  a.click();
  toast('画像を保存しました');
} catch (e) {
  toast('この動画は保護されていて保存できません');
}
