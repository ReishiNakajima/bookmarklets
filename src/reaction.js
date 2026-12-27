// @name 反射神経テスト
// @category ゲーム
// @desc 緑になったら押す。5回の平均
const p = panel('reaction', '反射神経テスト', 300);
if (!p) return;
const pad = el('button', 'width:100%;height:160px;border:0;border-radius:10px;font:bold 18px sans-serif;cursor:pointer;background:#1a66d6;color:#fff', '押して開始');
const info = el('div');
const times = [];
let timer = 0;
let at = 0;
const paint = (bg, text) => {
  pad.style.background = bg;
  pad.textContent = text;
};
pad.addEventListener('pointerdown', () => {
  if (at) {
    times.push(Math.round(performance.now() - at));
    at = 0;
    info.textContent = times.join(' / ') + ' ms';
    if (times.length >= 5) {
      paint('#1a66d6', '平均 ' + Math.round(times.reduce((a, b) => a + b) / 5) + ' ms（押すと再挑戦）');
      times.length = 0;
    } else paint('#1a66d6', times[times.length - 1] + ' ms（押すと次）');
  } else if (timer) {
    clearTimeout(timer);
    timer = 0;
    paint('#1a66d6', '早すぎ！ 押してやり直し');
  } else {
    paint('#c62828', '緑を待って…');
    timer = setTimeout(() => {
      timer = 0;
      at = performance.now();
      paint('#2e7d32', '押して！');
    }, 1000 + Math.random() * 2500);
  }
});
p.onStop(() => clearTimeout(timer));
p.body.append(pad, info);
