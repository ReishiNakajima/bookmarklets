// @name 神経衰弱
// @category ゲーム
// @desc 絵合わせ8組
const p = panel('memory', '神経衰弱', 300);
if (!p) return;
const start = () => {
  const icons = ['🐱', '🐶', '🍎', '🚃', '⭐', '🌸', '⚽', '🎵'];
  const deck = icons.concat(icons).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const grid = el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px');
  const info = el('div', '', '0 手');
  let open = [];
  let moves = 0;
  let done = 0;
  deck.forEach(icon => {
    const card = el('button', 'height:56px;font-size:28px;cursor:pointer;border:1px solid #888;border-radius:8px;background:#345;color:#000', '');
    card.addEventListener('click', () => {
      if (card.textContent || open.length === 2) return;
      card.textContent = icon;
      card.style.background = '#fff';
      open.push(card);
      if (open.length < 2) return;
      info.textContent = ++moves + ' 手';
      if (open[0].textContent === open[1].textContent) {
        open = [];
        if (++done === 8) info.textContent = moves + ' 手で全部そろいました！';
      } else setTimeout(() => {
        open.forEach(c => {
          c.textContent = '';
          c.style.background = '#345';
        });
        open = [];
      }, 700);
    });
    grid.append(card);
  });
  p.body.replaceChildren(grid, info, button('もう一回', start));
};
start();
