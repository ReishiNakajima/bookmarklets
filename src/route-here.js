// @name ここへの行き方
// @category 旅行・おでかけ
// @desc 選んだ住所・施設名への経路を Google マップで開く
const q = selected('行き先');
if (q) window.open('https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=' + encodeURIComponent(q.slice(0, 200)), '_blank', 'noopener');
