// @name 議事録ひな形
// @category 文章の仕事
// @desc 日付とページ名が入った議事録の枠をコピー
const d = new Date();
const date = d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + '日月火水木金土'[d.getDay()] + '）';
await copy([
  '■ 件名：' + document.title,
  '■ 日時：' + date,
  '■ 参加者：',
  '',
  '■ 決定事項',
  '・',
  '',
  '■ ToDo（担当／期限）',
  '・',
  '',
  '■ メモ',
  '・',
  '',
  '■ 参考：' + location.href,
].join('\n'));
toast('議事録のひな形をコピーしました');
