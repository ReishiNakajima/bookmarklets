// @name 速読トレーニング
// @category 勉強・語学
// @desc 本文を短い区切りで次々に表示する
const text = (getSelection().toString().trim() || mainNode().innerText).replace(/\s+/g, ' ');
const seg = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('ja', { granularity: 'word' }).segment(text)].map(x => x.segment) : text.split(/( )/);
const chunks = [];
for (const w of seg) {
  if (chunks.length && (chunks[chunks.length - 1].length + w.length <= 10 || /^[、。！？,.!?）」]/.test(w))) chunks[chunks.length - 1] += w;
  else chunks.push(w);
}
const p = panel('speedread', '速読トレーニング', 420);
if (!p) return;
let i = 0;
let speed = 600;
let timer = 0;
const view = el('div', 'font:bold 26px sans-serif;text-align:center;height:80px;line-height:80px;white-space:nowrap;overflow:hidden', '開始を押してください');
const info = el('div', 'font-size:12px;color:#666');
const show = () => { info.textContent = '毎分 ' + speed + ' 字　' + Math.round(i / Math.max(1, chunks.length) * 100) + '%'; };
const tick = () => {
  if (i >= chunks.length) {
    timer = 0;
    return;
  }
  const c = chunks[i++];
  view.textContent = c;
  show();
  timer = setTimeout(tick, c.length / speed * 60000);
};
p.body.append(view, info, button('開始／停止', () => {
  if (timer) {
    clearTimeout(timer);
    timer = 0;
  } else {
    if (i >= chunks.length) i = 0;
    tick();
  }
}), button('遅く', () => { speed = Math.max(200, speed - 100); show(); }), button('速く', () => { speed += 100; show(); }), button('最初から', () => { i = 0; show(); }));
p.onStop(() => clearTimeout(timer));
show();
