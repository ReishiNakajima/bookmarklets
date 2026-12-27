// @name 猫じゃらし
// @category あそび
// @desc マウスの先のおもちゃを猫が追って飛びつく（もう一度押すか Esc で終了）
const s = session('cattoy');
if (!s) return;
const cat = catSprite();
const voice = el('div', 'position:fixed;left:0;bottom:92px;font:bold 15px sans-serif;color:#000;background:#fff;border:1px solid #888;border-radius:10px;padding:1px 10px;white-space:nowrap;pointer-events:none;display:none');
const toy = el('div', 'position:fixed;left:-99px;top:-99px;font-size:34px;line-height:1;pointer-events:none', '🪶');
s.root.append(cat.svg, voice, toy);
let mx = innerWidth / 2;
let my = innerHeight / 2;
let x = -150;
let dir = 1;
let phase = 0;
// 跳んでいる間の高さと上向きの速さ
let h = 0;
let vy = 0;
let wait = 0;
let talk = 0;
let caught = 0;
let got = false;
let last = 0;
let frame = 0;
const GRAVITY = 1400;
const tick = now => {
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;
  wait -= dt;
  const center = x + cat.width / 2;
  const gap = mx - center;
  let state = 'stand';
  if (h > 0 || vy > 0) {
    vy -= GRAVITY * dt;
    h = Math.max(0, h + vy * dt);
    x += dir * 120 * dt;
    state = 'walk';
    // 頭の近くにおもちゃがあれば捕まえた
    if (!got && Math.hypot(mx - (center + dir * 45), my - (innerHeight - 55 - h)) < 55) {
      got = true;
      voice.textContent = 'つかまえた！ ' + ++caught + ' 回';
      talk = 1.5;
    }
    if (h === 0) {
      vy = 0;
      wait = 0.8;
    }
  } else if (Math.abs(gap) > 90) {
    dir = gap > 0 ? 1 : -1;
    const dx = Math.min(150, Math.abs(gap)) * dt;
    x += dir * dx;
    phase = cat.step(phase, dx);
    state = 'walk';
  } else if (wait <= 0 && my > innerHeight - 340) {
    dir = gap > 0 ? 1 : -1;
    got = false;
    vy = Math.sqrt(2 * GRAVITY * Math.max(30, Math.min(260, innerHeight - 60 - my)));
  } else if (my <= innerHeight - 340) state = 'sit';
  cat.draw(state, now / 1000, phase);
  cat.svg.style.transform = 'translate(' + x + 'px,' + -h + 'px) scaleX(' + dir + ')';
  talk -= dt;
  voice.style.display = talk > 0 ? 'block' : 'none';
  voice.style.left = Math.max(0, x + 40) + 'px';
  frame = requestAnimationFrame(tick);
};
const onMove = e => {
  mx = e.clientX;
  my = e.clientY;
  toy.style.left = mx - 17 + 'px';
  toy.style.top = my - 17 + 'px';
};
addEventListener('pointermove', onMove, true);
s.onStop(() => {
  cancelAnimationFrame(frame);
  removeEventListener('pointermove', onMove, true);
});
frame = requestAnimationFrame(tick);
