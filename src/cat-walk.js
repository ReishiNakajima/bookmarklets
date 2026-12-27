// @name 猫の散歩
// @category あそび
// @desc 猫がページの下端を散歩する。ときどき座る・毛づくろい・昼寝。つつくと鳴く（もう一度押すか Esc で帰る）
const s = session('catwalk');
if (!s) return;
const cat = catSprite();
const voice = el('div', 'position:fixed;left:0;bottom:92px;font:bold 15px sans-serif;color:#000;background:#fff;border:1px solid #888;border-radius:10px;padding:1px 10px;white-space:nowrap;pointer-events:none;display:none');
const hit = el('div', 'position:fixed;left:0;bottom:0;width:110px;height:70px;cursor:pointer');
s.root.append(cat.svg, voice, hit);

let state = 'walk';
let remain = 6;
let x = -200;
let dir = 1;
let phase = 0;
let talk = 0;
let last = 0;
let frame = 0;
const set = (next, seconds) => {
  state = next;
  remain = seconds;
};
const say = (text, seconds) => {
  voice.textContent = text;
  talk = seconds;
};
// 歩き終わったら座るか立ち止まる。座った後は毛づくろいや昼寝もする
const choose = () => {
  const r = Math.random();
  if (state === 'walk') return r < 0.5 ? set('stand', 1 + Math.random() * 2) : set('sit', 2 + Math.random() * 3);
  if (state === 'sit' && r < 0.45) return set('groom', 3 + Math.random() * 3);
  if ((state === 'sit' || state === 'groom') && r > 0.75) return set('nap', 8 + Math.random() * 10);
  set('walk', 5 + Math.random() * 9);
};
const tick = now => {
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;
  const t = now / 1000;
  remain -= dt;
  const width = cat.width;
  if (remain <= 0 && (state !== 'walk' || (x > 0 && x < innerWidth - width))) choose();
  if (state === 'walk') {
    const dx = 55 * dt;
    x += dir * dx;
    phase = cat.step(phase, dx);
    if (x > innerWidth - width) dir = -1;
    if (x < 0 && dir < 0) dir = 1;
  }
  if (state === 'nap') say('💤', 0.1);
  cat.draw(state, t, phase);
  talk -= dt;
  // 左向きのときは絵を裏返す
  cat.svg.style.transform = 'translateX(' + x + 'px) scaleX(' + dir + ')';
  hit.style.left = x + 15 + 'px';
  voice.style.display = talk > 0 ? 'block' : 'none';
  voice.style.left = Math.max(0, x + (dir > 0 ? 100 : 0)) + 'px';
  frame = requestAnimationFrame(tick);
};
hit.addEventListener('click', () => {
  set('sit', 2.5);
  say('にゃー', 1.5);
});
frame = requestAnimationFrame(tick);
s.onStop(() => cancelAnimationFrame(frame));
