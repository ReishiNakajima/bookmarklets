// @name 読みやすくする
// @category 読みやすく
// @desc 本文の文字を大きく、行間と幅を整える（もう一度押すと戻る）
if (window.__bmReadStop) {
  window.__bmReadStop();
  return;
}
const articles = document.querySelectorAll('article');
const main = articles.length === 1 ? articles[0] : document.querySelector('main') || document.body;
const undo = [restyle(main, { 'max-width': '38em', 'margin-left': 'auto', 'margin-right': 'auto', float: 'none', 'font-size': '19px', 'line-height': '2' })];
for (const node of main.querySelectorAll('p,li,dd,dt,blockquote,td')) {
  undo.push(restyle(node, { 'font-size': '19px', 'line-height': '2', 'letter-spacing': '.02em' }));
}
main.scrollIntoView();
window.__bmReadStop = () => {
  undo.reverse().forEach(f => f());
  delete window.__bmReadStop;
};
