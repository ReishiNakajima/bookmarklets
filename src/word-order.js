// @name 並べ替え問題
// @category 勉強・語学
// @desc 英文の語順を組み立てる
const list = enSentences().filter(x => x.split(' ').length >= 5 && x.split(' ').length <= 14);
if (!list.length) return toast('ちょうどよい長さの英文がありません');
const p = panel('order', '並べ替え問題', 380);
if (!p) return;
const next = () => {
  const answer = list[Math.floor(Math.random() * list.length)];
  const made = el('div', 'min-height:44px;border-bottom:2px solid #888;font:16px serif');
  const picked = [];
  const info = el('div');
  const buttons = answer.split(' ').map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(([, word]) => button(word, b => {
    b.style.display = 'none';
    picked.push({ b, word });
    made.textContent = picked.map(x => x.word).join(' ');
    if (made.textContent.length >= answer.length) info.textContent = made.textContent === answer ? '正解！' : '正しくは：' + answer;
  }));
  p.body.replaceChildren(made, ...buttons, info, button('1語戻す', () => {
    const x = picked.pop();
    if (!x) return;
    x.b.style.display = '';
    made.textContent = picked.map(y => y.word).join(' ');
    info.textContent = '';
  }), button('次の問題', next));
};
next();
