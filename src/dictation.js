// @name 書き取り練習
// @category 勉強・語学
// @desc 英文を聞いて打ち込み、違う語を確かめる
const list = enSentences().filter(x => x.length < 120);
if (!list.length) return toast('短い英文が見つかりません');
const p = panel('dictation', '書き取り練習', 380);
if (!p) return;
let cur = '';
const input = area('聞こえた英文を打つ', '', 70);
const out = el('div', 'margin-top:6px');
const words = t => t.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
const next = () => {
  cur = list[Math.floor(Math.random() * list.length)];
  input.value = '';
  out.replaceChildren();
  say(cur, 0.9);
};
p.body.append(button('問題を出す', next), button('もう一度聞く', () => cur && say(cur, 0.8)), input, button('答え合わせ', () => {
  if (!cur) return;
  const mine = words(input.value);
  const spans = cur.split(' ').map(w => el('span', 'margin-right:4px;background:' + (words(w).every(x => mine.includes(x)) ? '#d5f5d5' : '#ffd9d9'), w));
  out.replaceChildren(...spans);
}), out);
p.onStop(() => speechSynthesis.cancel());
