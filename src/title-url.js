// @name タイトルとURL
// @category コピー
// @desc 2行の「タイトル／URL」でコピー
await copy(document.title + '\n' + location.href);
toast('タイトルと URL をコピーしました');
