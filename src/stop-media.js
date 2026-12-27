// @name 音を全部止める
// @category 画像・動画
// @desc ページ内の動画と音声をまとめて停止
const list = [...document.querySelectorAll('video,audio')];
list.forEach(m => {
  m.autoplay = false;
  m.pause();
});
toast(list.length ? list.length + ' 個の再生を止めました' : '止めるものがありません（埋め込み枠の中は届きません）');
