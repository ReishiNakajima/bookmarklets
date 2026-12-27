// @name ストップウォッチ
// @category 数字と時間
// @desc 計測とラップ。結果をコピーできる
const p = panel('stopwatch', 'ストップウォッチ', 240);
if (!p) return;
let start = 0;
let kept = 0;
const laps = [];
const now = () => kept + (start ? performance.now() - start : 0);
const fmt = ms => Math.floor(ms / 60000) + ':' + (ms % 60000 / 1000).toFixed(1).padStart(4, '0');
const time = el('div', 'font:bold 32px monospace', '0:00.0');
const list = el('div', 'font:13px monospace');
p.body.append(time, button('開始／停止', () => {
  if (start) {
    kept = now();
    start = 0;
  } else start = performance.now();
}), button('ラップ', () => {
  laps.push(laps.length + 1 + '. ' + fmt(now()));
  list.append(el('div', '', laps[laps.length - 1]));
}), button('戻す', () => {
  start = kept = 0;
  laps.length = 0;
  list.replaceChildren();
}), list, copyButton('コピー', () => laps.concat('計 ' + fmt(now())).join('\n')));
const id = setInterval(() => { time.textContent = fmt(now()); }, 100);
p.onStop(() => clearInterval(id));
