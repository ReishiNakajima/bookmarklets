// @name 代替テキストの点検
// @category ページ点検
// @desc alt のない画像に赤枠を付ける
const s = session('altcheck');
if (!s) return;
const bad = [...document.images].filter(i => !i.hasAttribute('alt'));
bad.forEach(i => s.onStop(restyle(i, { outline: '4px solid #e53935' })));
toast('画像 ' + document.images.length + ' 個のうち、alt なしは ' + bad.length + ' 個\nもう一度押すと戻ります');
