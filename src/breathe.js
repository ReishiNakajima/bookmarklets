// @name 1分深呼吸
// @category 息抜き
// @desc 丸の大きさに合わせて1分間呼吸する（Esc で終了）
const s = session('breathe');
if (!s) return;
const back = el('div', 'position:fixed;inset:0;background:rgba(10,30,40,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;color:#fff;font:24px/1.6 sans-serif');
const area = el('div', 'width:260px;height:260px;display:flex;align-items:center;justify-content:center');
const circle = el('div', 'width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,#b2ebf2,#26a69a);transform:scale(.35)');
const text = el('div');
const rest = el('div', 'font-size:14px;color:#9cc');
area.append(circle);
back.append(area, text, rest);
s.root.append(back);
const start = Date.now();
// 4秒吸って、6秒吐く。6回で1分
let phase = '';
const tick = () => {
  const t = (Date.now() - start) / 1000;
  if (t >= 60) {
    text.textContent = 'おつかれさまでした';
    rest.textContent = 'Esc で閉じる';
    clearInterval(timer);
    return;
  }
  const next = t % 10 < 4 ? 'in' : 'out';
  if (next !== phase) {
    phase = next;
    circle.animate([{ transform: 'scale(' + (next === 'in' ? .35 : 1) + ')' }, { transform: 'scale(' + (next === 'in' ? 1 : .35) + ')' }], { duration: next === 'in' ? 4000 : 6000, easing: 'ease-in-out', fill: 'forwards' });
    text.textContent = next === 'in' ? '吸って' : '吐いて';
  }
  rest.textContent = '残り ' + Math.ceil(60 - t) + ' 秒 ／ Esc：終了';
};
const timer = setInterval(tick, 200);
s.onStop(() => clearInterval(timer));
back.addEventListener('click', s.stop);
tick();
