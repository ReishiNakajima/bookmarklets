// @name 英文リスニング
// @category 勉強・語学
// @desc 英文を1文ずつ読み上げる。速さを変えてくり返し聞ける
const list = enSentences();
if (!list.length) return toast('英文が見つかりません');
const p = panel('enlisten', '英文リスニング', 380);
if (!p) return;
let i = 0;
let rate = 1;
let hidden = false;
const view = el('div', 'font:18px/1.6 serif;min-height:60px');
const info = el('div', 'font-size:12px;color:#666');
const show = speak => {
  view.textContent = hidden ? '（文字を隠しています）' : list[i];
  info.textContent = (i + 1) + ' / ' + list.length + '　速さ ' + rate;
  if (speak) say(list[i], rate);
};
p.body.append(view, info, button('前', () => { i = Math.max(0, i - 1); show(true); }), button('聞く', () => show(true)), button('次', () => { i = Math.min(list.length - 1, i + 1); show(true); }), button('速さ', () => { rate = rate >= 1.2 ? 0.6 : Math.round((rate + 0.2) * 10) / 10; show(true); }), button('文字を隠す／出す', () => { hidden = !hidden; show(); }));
p.onStop(() => speechSynthesis.cancel());
show();
