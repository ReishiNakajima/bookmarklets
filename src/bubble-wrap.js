// @name プチプチ
// @category 息抜き
// @desc 画面が緩衝材になり、クリックやドラッグでつぶせる（Esc で終了）
const s = session('bubble');
if (!s) return;
const back = el('div', 'position:fixed;inset:0;overflow:hidden;background:#cfe3ee;display:flex;flex-wrap:wrap;align-content:flex-start;gap:8px;padding:48px 12px 12px;box-sizing:border-box;cursor:pointer;user-select:none');
const bar = el('div', 'position:fixed;left:50%;top:8px;transform:translateX(-50%);white-space:nowrap;background:rgba(0,0,0,.8);color:#fff;padding:5px 12px;border-radius:6px;font:13px/1.6 sans-serif');
const SIZE = 56;
const total = Math.floor((innerWidth - 16) / (SIZE + 8)) * Math.floor((innerHeight - 60) / (SIZE + 8));
let count = 0;
let left = 0;
const RAISED = 'radial-gradient(circle at 35% 30%,#fff,#bcd8e8 55%,#8fb6cc)';
const fill = () => {
  left = total;
  back.replaceChildren();
  for (let i = 0; i < total; i++) {
    const b = el('div', 'width:' + SIZE + 'px;height:' + SIZE + 'px;border-radius:50%;box-shadow:0 3px 6px rgba(0,0,0,.25);background:' + RAISED);
    const pop = () => {
      if (b.dataset.done) return;
      b.dataset.done = '1';
      b.style.background = '#b3cede';
      b.style.boxShadow = 'inset 0 2px 6px rgba(0,0,0,.3)';
      b.style.transform = 'scale(.92)';
      bar.textContent = 'つぶした数：' + ++count + ' ／ Esc：終了';
      if (!--left) setTimeout(fill, 600);
    };
    b.addEventListener('pointerdown', e => {
      b.releasePointerCapture(e.pointerId);
      pop();
    });
    b.addEventListener('pointerenter', e => {
      if (e.buttons) pop();
    });
    back.append(b);
  }
};
bar.textContent = 'プチプチ ／ Esc：終了';
fill();
s.root.append(back, bar);
