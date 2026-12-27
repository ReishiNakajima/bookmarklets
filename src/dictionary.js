// @name 辞書で引く
// @category 調べる
// @desc 選んだ語を Weblio 辞書で引く
const q = getSelection().toString().trim() || prompt('調べる言葉', '');
if (q) window.open('https://www.weblio.jp/content/' + encodeURIComponent(q.slice(0, 80)), '_blank', 'noopener');
