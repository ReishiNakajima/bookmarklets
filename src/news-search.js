// @name 関連ニュース
// @category 調べる
// @desc 選んだ語（なければタイトル）で Google ニュースを検索
const q = getSelection().toString().trim() || document.title.split(/[|｜\-–—:：]/)[0].trim();
window.open('https://news.google.com/search?hl=ja&gl=JP&ceid=JP:ja&q=' + encodeURIComponent(q.slice(0, 100)), '_blank', 'noopener');
