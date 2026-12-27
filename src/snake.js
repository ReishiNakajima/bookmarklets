// @name スネーク
// @category ゲーム
// @desc 矢印キーで蛇を動かしてエサを食べる
const p = panel('snake', 'スネーク（矢印キー）', 326);
if (!p) return;
const c = el('canvas', 'width:300px;height:300px;background:#123;border-radius:6px');
c.width = c.height = 300;
const g = c.getContext('2d');
const info = el('div');
let body, dir, next, food, dead, started;
const place = () => {
  do food = [Math.floor(Math.random() * 20), Math.floor(Math.random() * 20)];
  while (body.some(s => s[0] === food[0] && s[1] === food[1]));
};
const reset = () => {
  body = [[10, 10], [9, 10], [8, 10]];
  dir = next = [1, 0];
  dead = false;
  started = false;
  place();
};
const draw = () => {
  g.clearRect(0, 0, 300, 300);
  g.fillStyle = '#e53935';
  g.fillRect(food[0] * 15 + 2, food[1] * 15 + 2, 11, 11);
  g.fillStyle = dead ? '#888' : '#7ddf64';
  for (const s of body) g.fillRect(s[0] * 15 + 1, s[1] * 15 + 1, 13, 13);
  info.textContent = (dead ? 'ゲームオーバー　' : started ? '' : '矢印キーで開始　') + '長さ ' + body.length;
};
const tick = () => {
  if (dead || !started) return;
  dir = next;
  const head = [body[0][0] + dir[0], body[0][1] + dir[1]];
  if (head[0] < 0 || head[1] < 0 || head[0] > 19 || head[1] > 19 || body.some(s => s[0] === head[0] && s[1] === head[1])) dead = true;
  else {
    body.unshift(head);
    if (head[0] === food[0] && head[1] === food[1]) place();
    else body.pop();
  }
  draw();
};
const onKey = e => {
  const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
  if (!d) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (d[0] !== -dir[0] || d[1] !== -dir[1]) next = d;
  started = true;
};
addEventListener('keydown', onKey, true);
reset();
draw();
const id = setInterval(tick, 130);
p.onStop(() => {
  clearInterval(id);
  removeEventListener('keydown', onKey, true);
});
p.body.append(c, info, button('最初から', () => {
  reset();
  draw();
}));
