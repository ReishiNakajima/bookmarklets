// @name Markdownリンク
// @category コピー
// @desc [タイトル](URL) の形でコピー
const t = document.title.replace(/[\[\]]/g, '\\$&');
await copy('[' + t + '](' + location.href.replace(/\)/g, '%29') + ')');
toast('Markdown のリンクをコピーしました');
