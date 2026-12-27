// @name 行き先の天気
// @category 旅行・おでかけ
// @desc 選んだ地名の天気を検索
const q = selected('どこの天気？');
if (q) window.open('https://www.google.com/search?q=' + encodeURIComponent(q.slice(0, 60) + ' 天気 週間'), '_blank', 'noopener');
