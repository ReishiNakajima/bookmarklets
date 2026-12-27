// @name 文字数と読む時間
// @category 読み解く
// @desc 選択範囲（なければ本文）の文字数と、読む時間の目安を表示
const sel = getSelection().toString();
let text = sel;
let what = '選択範囲';
if (!sel.trim()) {
  const articles = document.querySelectorAll('article');
  const node = articles.length === 1 ? articles[0] : document.querySelector('main') || document.body;
  text = node.innerText;
  what = node === document.body ? 'ページ全体' : '本文';
}
const n = [...text.replace(/\s/g, '')].length;
const min = n / 500;
toast(what + '：' + n.toLocaleString() + ' 字\n読む時間の目安：' + (min < 1 ? '1分未満' : '約' + Math.round(min) + '分'));
