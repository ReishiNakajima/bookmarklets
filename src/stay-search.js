// @name 宿を比べる
// @category 旅行・おでかけ
// @desc 選んだ地名・宿名を各予約サイトで探すボタンを並べる
const q = selected('地名か宿の名前');
if (!q) return;
const e = encodeURIComponent(q.slice(0, 60));
const p = panel('stay', '宿を探す：' + q.slice(0, 20), 280);
if (!p) return;
for (const [n, u] of [['楽天トラベル', 'site:travel.rakuten.co.jp '], ['じゃらん', 'site:jalan.net '], ['一休', 'site:ikyu.com '], ['Booking.com', 'site:booking.com ']]) p.body.append(openButton(n, 'https://www.google.com/search?q=' + encodeURIComponent(u + q.slice(0, 60))));
p.body.append(openButton('Google ホテル', 'https://www.google.com/travel/search?q=' + e));
