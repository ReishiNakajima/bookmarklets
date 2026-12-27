// @name Xに投稿
// @category 送る
// @desc X の投稿欄に選択文（なければタイトル）と URL を入れる（投稿は自分で押す）
const text = (getSelection().toString().trim() || document.title).slice(0, 100);
window.open('https://x.com/intent/post?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(location.href), '_blank', 'noopener');
