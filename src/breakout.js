// @name ブロック崩し
// @category あそび
// @desc 今の画面の文章や画像がブロックになる（クリックで発射、Esc で終了して元に戻る）
if (window.__bmBreakStop) {
  window.__bmBreakStop();
  return;
}
const { spans, unwrap } = wrapText(/[\s\S]{1,4}/gu, true);
const W = innerWidth;
const H = innerHeight;
// 実際に見えているものだけをブロックにする。下の方はバーを動かす場所として空ける
const bricks = [];
for (const node of [...spans, ...document.querySelectorAll('img,video,canvas,button,input')]) {
  const r = node.getBoundingClientRect();
  if (r.width < 6 || r.height < 6 || r.top < 0 || r.bottom > H - 140 || r.left < 0 || r.right > W) continue;
  const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  if (top && (node.contains(top) || top.contains(node))) bricks.push({ node, r });
}
if (!bricks.length) {
  unwrap();
  toast('崩せるものがありません（少しスクロールして試してください）');
  return;
}
const hidden = [];
const { host, root } = overlay();
const canvas = el('canvas', 'position:fixed;left:0;top:0;width:100vw;height:100vh;cursor:none');
canvas.width = W;
canvas.height = H;
root.append(canvas);
const g = canvas.getContext('2d');
const PADDLE = 140;
const BALL = 9;
const SPEED = 420;
let px = W / 2;
let ball = null;
let lives = 3;
let score = 0;
let last = 0;
let frame = 0;
const launch = () => {
  if (ball || !lives || !bricks.length) return;
  const a = (Math.random() - 0.5) * 1.2;
  ball = { x: px, y: H - 60, vx: Math.sin(a) * SPEED, vy: -Math.cos(a) * SPEED };
};
const move = dt => {
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  if (ball.x < BALL) ball.vx = Math.abs(ball.vx);
  if (ball.x > W - BALL) ball.vx = -Math.abs(ball.vx);
  if (ball.y < BALL) ball.vy = Math.abs(ball.vy);
  if (ball.vy > 0 && ball.y > H - 44 && ball.y < H - 24 && Math.abs(ball.x - px) < PADDLE / 2 + BALL) {
    // 当たった位置で跳ね返る向きを変える
    const a = (ball.x - px) / (PADDLE / 2 + BALL) * 1.1;
    ball.vx = Math.sin(a) * SPEED;
    ball.vy = -Math.cos(a) * SPEED;
  }
  const i = bricks.findIndex(({ r }) => ball.x > r.left - BALL && ball.x < r.right + BALL && ball.y > r.top - BALL && ball.y < r.bottom + BALL);
  if (i >= 0) {
    const [{ node, r }] = bricks.splice(i, 1);
    if (ball.x < r.left || ball.x > r.right) ball.vx = -ball.vx;
    else ball.vy = -ball.vy;
    hidden.push(restyle(node, { visibility: 'hidden' }));
    score += 10;
  }
  if (ball.y > H || !bricks.length) {
    if (bricks.length) lives--;
    ball = null;
  }
};
const tick = now => {
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;
  // 細い文字をすり抜けないように、小刻みに進める
  for (let i = 0; i < 6 && ball; i++) move(dt / 6);
  g.clearRect(0, 0, W, H);
  g.fillStyle = '#e53935';
  g.fillRect(px - PADDLE / 2, H - 36, PADDLE, 12);
  g.beginPath();
  g.arc(ball ? ball.x : px, ball ? ball.y : H - 46, BALL, 0, Math.PI * 2);
  g.fill();
  const msg = !bricks.length ? '全部崩しました！ Esc で終了' : !lives ? 'ゲームオーバー Esc で終了' : ball ? '' : 'クリックで発射 ／ Esc：終了';
  g.font = 'bold 16px sans-serif';
  g.textAlign = 'center';
  g.fillStyle = 'rgba(0,0,0,.85)';
  g.fillRect(W / 2 - 200, H - 100, 400, 30);
  g.fillStyle = '#fff';
  g.fillText(score + ' 点 ／ 残り ' + lives + (msg ? ' ／ ' + msg : ''), W / 2, H - 80);
  frame = requestAnimationFrame(tick);
};
const stop = () => {
  cancelAnimationFrame(frame);
  removeEventListener('keydown', onKey, true);
  removeEventListener('scroll', stop);
  removeEventListener('resize', stop);
  hidden.forEach(f => f());
  unwrap();
  host.remove();
  delete window.__bmBreakStop;
};
const onKey = e => {
  if (e.key === 'Escape') stop();
};
canvas.addEventListener('mousemove', e => px = e.clientX);
canvas.addEventListener('click', launch);
canvas.addEventListener('wheel', e => e.preventDefault(), { passive: false });
addEventListener('keydown', onKey, true);
addEventListener('scroll', stop);
addEventListener('resize', stop);
window.__bmBreakStop = stop;
frame = requestAnimationFrame(tick);
