// @name エサと毛糸玉
// @category あそび
// @desc 好きな場所にエサや毛糸玉を置くと、猫が食べに来たり転がして遊んだりする（Esc で終了）
const s = session('catfood');
if (!s) return;
const cat = catSprite();
const voice = el('div', 'position:fixed;left:0;bottom:92px;font:bold 15px sans-serif;color:#000;background:#fff;border:1px solid #888;border-radius:10px;padding:1px 10px;white-space:nowrap;pointer-events:none;display:none');
const layer = el('div', 'position:fixed;inset:0;display:none;cursor:copy');
const bar = el('div', 'position:fixed;right:12px;top:12px;display:flex;gap:4px');
s.root.append(layer, cat.svg, voice, bar);
let placing = '';
const items = [];
const choose = kind => () => {
  placing = kind;
  layer.style.display = 'block';
};
bar.append(button('🐟 エサを置く', choose('🐟')), button('🧶 毛糸玉を置く', choose('🧶')), button('終了', s.stop));
layer.addEventListener('click', e => {
  const node = el('div', 'position:fixed;font-size:30px;line-height:1;pointer-events:none', placing);
  s.root.append(node);
  items.push({ kind: placing, node, x: e.clientX, y: e.clientY, vx: 0, vy: 0, hits: 0, eat: 0 });
  layer.style.display = 'none';
});
let x = 20;
let dir = 1;
let phase = 0;
let talk = 0;
let rest = 0;
let last = 0;
let frame = 0;
const say = text => {
  voice.textContent = text;
  talk = 1.5;
};
const remove = item => {
  item.node.remove();
  items.splice(items.indexOf(item), 1);
};
const tick = now => {
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;
  const ground = innerHeight - 22;
  // 置いた物は下まで落ちる。毛糸玉は転がって端で跳ね返る
  for (const i of items) {
    i.vy += 900 * dt;
    i.y += i.vy * dt;
    i.x += i.vx * dt;
    if (i.y > ground) {
      i.y = ground;
      i.vy = i.vy > 120 ? -i.vy * 0.4 : 0;
      i.vx *= Math.pow(0.4, dt);
    }
    if (i.x < 16 || i.x > innerWidth - 16) {
      i.x = Math.max(16, Math.min(innerWidth - 16, i.x));
      i.vx = -i.vx;
    }
    i.node.style.left = i.x - 15 + 'px';
    i.node.style.top = i.y - 15 + 'px';
    if (i.kind === '🧶') i.node.style.transform = 'rotate(' + i.x * 4 + 'deg)';
  }
  const item = items[0];
  let state = 'sit';
  rest -= dt;
  if (item && rest <= 0) {
    // 鼻先が届く位置まで歩く
    const head = x + cat.width / 2 + dir * 55;
    const gap = item.x - head;
    if (Math.abs(gap) > 14 || item.y < ground - 4) {
      const want = item.x > x + cat.width / 2 ? 1 : -1;
      if (Math.abs(item.x - (x + cat.width / 2)) > 30) dir = want;
      const dx = Math.min(Math.abs(gap), 110 * dt);
      x += Math.sign(gap) * dx;
      phase = cat.step(phase, dx);
      state = Math.abs(gap) > 14 ? 'walk' : 'stand';
    } else if (item.kind === '🐟') {
      state = 'stand';
      item.eat += dt;
      item.node.style.transform = 'scale(' + Math.max(0, 1 - item.eat / 3) + ')';
      say('もぐもぐ');
      if (item.eat >= 3) {
        remove(item);
        say('ごちそうさま');
        rest = 3;
      }
    } else {
      item.vx = dir * (220 + Math.random() * 200);
      item.vy = -200;
      rest = 0.6;
      if (++item.hits >= 5) {
        remove(item);
        say('あきた');
        rest = 3;
      } else say('てしっ');
    }
  }
  cat.draw(state, now / 1000, phase);
  cat.svg.style.transform = 'translateX(' + x + 'px) scaleX(' + dir + ')';
  talk -= dt;
  voice.style.display = talk > 0 ? 'block' : 'none';
  voice.style.left = Math.max(0, x + 40) + 'px';
  frame = requestAnimationFrame(tick);
};
frame = requestAnimationFrame(tick);
s.onStop(() => cancelAnimationFrame(frame));
