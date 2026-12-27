// @name ToDoに追加
// @category 仕事・時短
// @desc 今のページ（と選択文）を作業ボードのToDoに入れる
const sel = getSelection().toString().trim().replace(/\s+/g, ' ').slice(0, 120);
window.open('https://reishinakajima.github.io/bookmarklets/work.html#add=' + encodeURIComponent(sel || document.title.slice(0, 120)) + '&link=' + encodeURIComponent(location.href), '_blank');
