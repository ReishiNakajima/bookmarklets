// @name 猫が来る
// @category あそび
// @desc 猫が画面を歩き回り、ときどき文章の上で寝る。つつくと逃げる（もう一度押すと帰る）
if (window.__bmCatStop) {
  window.__bmCatStop();
  return;
}
const { host, root } = overlay();
const cat = el('div', 'position:fixed;left:0;top:0;font-size:56px;line-height:1;cursor:pointer;user-select:none', '🐈');
const voice = el('div', 'position:fixed;left:0;top:0;font:bold 16px sans-serif;color:#000;background:#fff;border:1px solid #888;border-radius:10px;padding:2px 10px;white-space:nowrap;pointer-events:none;display:none');
root.append(cat, voice);
let x = -70;
let y = innerHeight - 70;
let goal = null;
let speed = 90;
let rest = 0;
let talk = 0;
let last = 0;
let frame = 0;
const say = s => {
  voice.textContent = s;
  talk = 1.5;
};
// 画面内の文章や画像の上を行き先にする
const pick = () => {
  const spots = [...document.querySelectorAll('p,h1,h2,h3,li,img')].map(e => e.getBoundingClientRect()).filter(r => r.width > 60 && r.top > 40 && r.top < innerHeight - 40);
  const r = spots[Math.floor(Math.random() * spots.length)];
  return r
    ? { x: Math.min(innerWidth - 60, r.left + Math.random() * r.width), y: r.top - 36 }
    : { x: Math.random() * (innerWidth - 60), y: Math.random() * (innerHeight - 60) };
};
const tick = t => {
  const dt = Math.min(0.05, (t - last) / 1000 || 0);
  last = t;
  if (rest > 0) {
    rest -= dt;
  } else {
    if (!goal) goal = pick();
    const dx = goal.x - x;
    const dy = goal.y - y;
    const d = Math.hypot(dx, dy);
    if (d <= speed * dt) {
      x = goal.x;
      y = goal.y;
      goal = null;
      speed = 90;
      rest = 2 + Math.random() * 5;
      say(rest > 4 ? '💤 すやすや' : 'にゃ');
      if (rest > 4) talk = rest;
    } else {
      x += dx / d * speed * dt;
      y += dy / d * speed * dt;
      // 絵文字の猫は左向きなので、右へ進むときは裏返し、歩く間は少し弾ませる
      cat.style.transform = 'translateY(' + Math.abs(Math.sin(t / 90)) * -5 + 'px) scaleX(' + (dx > 0 ? -1 : 1) + ')';
    }
  }
  talk -= dt;
  cat.style.left = x + 'px';
  cat.style.top = y + 'px';
  voice.style.display = talk > 0 ? 'block' : 'none';
  voice.style.left = x + 20 + 'px';
  voice.style.top = y - 24 + 'px';
  frame = requestAnimationFrame(tick);
};
cat.addEventListener('click', () => {
  say('にゃー！');
  rest = 0;
  speed = 420;
  goal = { x: Math.random() * (innerWidth - 60), y: Math.random() * (innerHeight - 60) };
});
window.__bmCatStop = () => {
  cancelAnimationFrame(frame);
  host.remove();
  delete window.__bmCatStop;
};
frame = requestAnimationFrame(tick);
