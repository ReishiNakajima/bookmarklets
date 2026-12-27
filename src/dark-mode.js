// @name 画面を暗くする
// @category 読みやすく
// @desc 色を反転して暗い画面にする。もう一度押すと戻る
const s = session('dark');
if (!s) return;
s.onStop(pageStyle('html{filter:invert(1) hue-rotate(180deg)!important;background:#fff!important}img,video,picture,canvas,iframe,[style*="background-image"]{filter:invert(1) hue-rotate(180deg)!important}picture img{filter:none!important}'));
toast('もう一度押すか Esc で戻ります');
