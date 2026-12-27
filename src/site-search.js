// @name このサイト内を検索
// @category 調べる
// @desc 今のサイトに絞って Google で検索
const q = getSelection().toString().trim() || prompt('このサイトで探す言葉', '');
if (q) window.open('https://www.google.com/search?q=' + encodeURIComponent('site:' + location.hostname + ' ' + q), '_blank', 'noopener');
