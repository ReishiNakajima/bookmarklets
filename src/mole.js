// @name モグラたたき
// @category 息抜き
// @desc ページのあちこちから出るモグラを30秒間たたく（Esc で終了）
const s = session('mole');
if (!s) return;
const bar = el('div', 'position:fixed;left:50%;top:8px;transform:translateX(-50%);white-space:nowrap;background:rgba(0,0,0,.85);color:#fff;padding:6px 12px;border-radius:6px;font:14px/1.6 sans-serif');
s.root.append(bar);
let score = 0;
let left = 30;
const show = () => {
  bar.textContent = 'モグラ ' + score + ' 匹 ／ 残り ' + left + ' 秒 ／ Esc：終了';
};
const pop = () => {
  const m = el('div', 'position:fixed;font-size:48px;line-height:1;cursor:pointer;user-select:none', '🐹');
  m.style.left = Math.random() * (innerWidth - 60) + 'px';
  m.style.top = 50 + Math.random() * (innerHeight - 110) + 'px';
  s.root.append(m);
  m.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], 150);
  const hide = setTimeout(() => m.remove(), 1100);
  m.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (!left || m.textContent !== '🐹') return;
    clearTimeout(hide);
    m.textContent = '💥';
    score++;
    show();
    setTimeout(() => m.remove(), 250);
  });
};
const popper = setInterval(pop, 650);
const clock = setInterval(() => {
  if (!--left) {
    clearInterval(popper);
    clearInterval(clock);
    bar.textContent = '終了！ ' + score + ' 匹たたきました（Esc で閉じる）';
  } else show();
}, 1000);
s.onStop(() => {
  clearInterval(popper);
  clearInterval(clock);
});
show();
