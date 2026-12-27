// @name 目の体操
// @category 息抜き
// @desc 顔を動かさず、動く点を目で追う（40秒。Esc で終了）
const s = session('eye');
if (!s) return;
const back = el('div', 'position:fixed;inset:0;background:#10161c;color:#fff;font:16px/1.6 sans-serif;text-align:center');
const text = el('div', 'position:fixed;left:0;right:0;bottom:24px');
const dot = el('div', 'position:fixed;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:#ffd54f;box-shadow:0 0 18px #ffd54f');
back.append(dot, text);
s.root.append(back);
// 8秒ずつ：左右、上下、斜め2本、円
const STEPS = [
  ['左右', a => [Math.sin(a), 0]],
  ['上下', a => [0, Math.sin(a)]],
  ['斜め', a => [Math.sin(a), Math.sin(a)]],
  ['反対の斜め', a => [Math.sin(a), -Math.sin(a)]],
  ['ぐるっと円', a => [Math.sin(a), -Math.cos(a)]],
];
const start = performance.now();
let frame = 0;
const tick = now => {
  const t = Math.max(0, (now - start) / 1000);
  const step = STEPS[Math.floor(t / 8)];
  if (!step) {
    dot.style.display = 'none';
    text.textContent = '目を閉じて、少し休みましょう（Esc で閉じる）';
    return;
  }
  const [x, y] = step[1]((t % 8) / 4 * Math.PI * 2);
  dot.style.left = innerWidth / 2 + x * innerWidth * .45 + 'px';
  dot.style.top = innerHeight / 2 + y * innerHeight * .4 + 'px';
  text.textContent = step[0] + ' ／ 顔は動かさず目で追う ／ Esc：終了';
  frame = requestAnimationFrame(tick);
};
frame = requestAnimationFrame(tick);
s.onStop(() => cancelAnimationFrame(frame));
back.addEventListener('click', s.stop);
