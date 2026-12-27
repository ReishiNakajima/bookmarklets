// @name Googleマップで開く
// @category 調べる
// @desc 選択した住所・店名を Google マップで検索（経路は地図側のボタンで調べる）
const q = getSelection().toString().replace(/\s+/g, ' ').trim() || (prompt('地図で探す住所・店名') || '').trim();
if (q) window.open('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q), '_blank', 'noopener');
