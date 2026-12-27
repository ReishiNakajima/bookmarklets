// @name 猫の散歩
// @category あそび
// @desc 猫がページの下端をずっと歩く。つつくと鳴く（もう一度押すか Esc で帰る）
const s = session('catwalk');
if (!s) return;
const cat = el('div', 'position:fixed;left:0;bottom:2px;font-size:52px;line-height:1;cursor:pointer;user-select:none', '🐈');
const voice = el('div', 'position:fixed;bottom:58px;font:bold 15px sans-serif;color:#000;background:#fff;border:1px solid #888;border-radius:10px;padding:1px 10px;white-space:nowrap;pointer-events:none;display:none', 'にゃー');
s.root.append(cat, voice);
let x = -60;
let dir = 1;
let rest = 0;
let talk = 0;
let last = 0;
let frame = 0;
const tick = now => {
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;
  let hop = 0;
  if (rest > 0) rest -= dt;
  else {
    x += dir * 70 * dt;
    // 端まで行ったら折り返す。ときどき立ち止まる
    if (x > innerWidth - 60) dir = -1;
    if (x < 0 && dir < 0) dir = 1;
    if (Math.random() < dt / 15) rest = 1 + Math.random() * 3;
    hop = Math.abs(Math.sin(now / 110)) * -4;
  }
  talk -= dt;
  // 絵文字の猫は左向きなので、右へ進むときは裏返す
  cat.style.transform = 'translate(' + x + 'px,' + hop + 'px) scaleX(' + -dir + ')';
  voice.style.display = talk > 0 ? 'block' : 'none';
  voice.style.left = Math.max(0, x) + 'px';
  frame = requestAnimationFrame(tick);
};
cat.addEventListener('click', () => {
  talk = 1.2;
  rest = 1.2;
});
frame = requestAnimationFrame(tick);
s.onStop(() => cancelAnimationFrame(frame));
