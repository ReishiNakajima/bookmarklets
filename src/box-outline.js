// @name 枠線を見る
// @category ページ点検
// @desc すべての要素に枠を付けて、配置の崩れを探す
const s = session('boxes');
if (!s) return;
s.onStop(pageStyle('*{outline:1px solid rgba(229,57,53,.55)!important}'));
toast('もう一度押すか Esc で戻ります');
