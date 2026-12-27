// @name 翻訳する
// @category 調べる
// @desc 選択文（なければページ）を Google 翻訳で日本語に（内容や URL が先方に送られる）
const sel = getSelection().toString().trim();
window.open(sel ? 'https://translate.google.com/?sl=auto&tl=ja&op=translate&text=' + encodeURIComponent(sel.slice(0, 4000)) : 'https://translate.google.com/translate?sl=auto&tl=ja&u=' + encodeURIComponent(location.href), '_blank', 'noopener');
