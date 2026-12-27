// @name 15パズル
// @category ゲーム
// @desc 数字をずらして順番にそろえる
const p = panel('puzzle15', '15パズル', 270);
if (!p) return;
const grid = el('div', 'display:grid;grid-template-columns:repeat(4,56px);gap:4px');
const info = el('div');
let cells = [...Array(15).keys()].map(i => i + 1).concat(0);
let moves = 0;
const near = (a, b) => Math.abs(a % 4 - b % 4) + Math.abs((a >> 2) - (b >> 2)) === 1;
const swap = i => {
  const z = cells.indexOf(0);
  if (!near(i, z)) return false;
  [cells[i], cells[z]] = [cells[z], cells[i]];
  return true;
};
const draw = () => {
  grid.replaceChildren(...cells.map((n, i) => {
    const b = el('button', 'height:56px;font:bold 20px sans-serif;cursor:pointer;border:1px solid #888;border-radius:6px;color:#000;background:' + (n ? '#ffe9b0' : 'transparent'), n ? String(n) : '');
    b.addEventListener('click', () => {
      if (!swap(i)) return;
      moves++;
      draw();
    });
    return b;
  }));
  info.textContent = moves && cells.every((n, i) => n === (i + 1) % 16) ? moves + ' 手で完成！' : moves + ' 手';
};
const shuffle = () => {
  for (let k = 0; k < 400; k++) swap(Math.floor(Math.random() * 16));
  moves = 0;
  draw();
};
p.body.append(grid, info, button('混ぜる', shuffle));
shuffle();
