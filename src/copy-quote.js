// @name 引用コピー
// @category コピー・送る
// @desc 選択文に出典（タイトル・URL・閲覧日）を付けてコピー
const sel = getSelection().toString().trim();
const d = new Date();
const source = '出典：' + (document.title || location.href) + '\n' + location.href +
  '\n（閲覧日：' + d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日）';
await copy(sel ? sel + '\n\n' + source : source);
toast(sel ? '引用と出典をコピーしました' : '出典をコピーしました');
