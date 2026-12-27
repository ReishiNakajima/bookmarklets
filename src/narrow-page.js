// @name 幅をしぼる
// @category 読みやすく
// @desc 横に長いページを中央の読みやすい幅にする
const s = session('narrow');
if (!s) return;
s.onStop(pageStyle('body{max-width:46em!important;margin-left:auto!important;margin-right:auto!important}img,video,table,pre{max-width:100%!important}p,li{line-height:1.9!important}'));
toast('もう一度押すか Esc で戻ります');
