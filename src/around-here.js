// @name 周辺を探す
// @category 旅行・おでかけ
// @desc 選んだ場所の近くのホテル・食事・駐車場などを地図で探す
const q = selected('どこの周辺？');
if (!q) return;
const p = panel('around', '「' + q.slice(0, 30) + '」の周辺', 280);
if (!p) return;
for (const k of ['ホテル', 'ランチ', 'カフェ', 'コンビニ', '駐車場', '観光スポット', '温泉', 'トイレ']) p.body.append(openButton(k, 'https://www.google.com/maps/search/' + encodeURIComponent(q.slice(0, 80) + ' 周辺 ' + k)));
