// @name 暗記カード
// @category 勉強・語学
// @desc 「問題,答え」を貼り付けると、めくるカードになる
const p = panel('cards', '暗記カード', 360);
if (!p) return;
const input = area('1行に1枚：問題,答え（タブ区切りも可）', getSelection().toString(), 110);
const card = el('div', 'font:bold 22px sans-serif;text-align:center;border:1px solid #888;border-radius:8px;padding:20px;margin-top:6px;cursor:pointer', 'ここを押す');
const info = el('div', 'font-size:12px;color:#666');
let deck = [];
let back = false;
input.addEventListener('input', () => { deck = []; });
card.addEventListener('click', () => {
  if (!deck.length) {
    deck = input.value.split('\n').map(l => l.split(/\t|,|、/)).filter(x => x[0] && x[1]).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    back = false;
    if (!deck.length) return toast('「問題,答え」の行を入れてください');
  } else if (!back) back = true;
  else {
    deck.shift();
    back = false;
    if (!deck.length) {
      card.textContent = '全部終わり！ 押すと最初から';
      return;
    }
  }
  card.textContent = back ? deck[0].slice(1).join('、') : deck[0][0];
  info.textContent = '残り ' + deck.length + ' 枚';
});
p.body.append(input, card, info);
