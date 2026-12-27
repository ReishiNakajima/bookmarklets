// @name メールで送る
// @category 送る
// @desc タイトル・URL・選択文を入れた新規メールを開く
const sel = getSelection().toString().trim().slice(0, 800);
location.href = 'mailto:?subject=' + encodeURIComponent(document.title) + '&body=' + encodeURIComponent((sel ? sel + '\n\n' : '') + location.href);
