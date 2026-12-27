// @name 画像を隠す
// @category 画面の片付け
// @desc 画像と動画を見えなくする。もう一度押すと戻る
const s = session('hideimg');
if (!s) return;
s.onStop(pageStyle('img,video,picture,svg,iframe{visibility:hidden!important}*{background-image:none!important}'));
toast('もう一度押すか Esc で戻ります');
