// @name 25分タイマー
// @category 数字と時間
// @desc 25分集中＋5分休憩をくり返す。残り時間はタブ名にも出る
const s = session('pomodoro');
if (!s) return;
const title = document.title;
let work = true;
let end = Date.now() + 25 * 60000;
let count = 0;
const box = el('div', 'position:fixed;left:16px;bottom:16px;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:8px 14px;font:14px sans-serif;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,.3)');
const label = el('div');
const time = el('div', 'font:bold 30px monospace');
const beep = () => {
  try {
    const a = new AudioContext();
    const o = a.createOscillator();
    o.connect(a.destination);
    o.start();
    o.stop(a.currentTime + 0.4);
    o.onended = () => a.close();
  } catch (e) {}
};
const tick = () => {
  let left = Math.ceil((end - Date.now()) / 1000);
  if (left <= 0) {
    if (work) count++;
    work = !work;
    end = Date.now() + (work ? 25 : 5) * 60000;
    left = Math.ceil((end - Date.now()) / 1000);
    beep();
    toast(work ? '休憩おわり。次の25分です' : '25分経ちました。5分休みましょう');
  }
  const t = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
  label.textContent = (work ? '集中' : '休憩') + '（完了 ' + count + ' 回）';
  time.textContent = t;
  document.title = t + ' ' + title;
};
box.append(label, time, button('終了', s.stop));
s.root.append(box);
tick();
const id = setInterval(tick, 500);
s.onStop(() => {
  clearInterval(id);
  document.title = title;
});
