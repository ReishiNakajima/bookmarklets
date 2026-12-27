// @name ルーレット
// @category 演出
// @desc 候補を並べて1つに決める（昼ごはん・順番決め）
const p = panel('roulette', 'ルーレット', 280);
if (!p) return;
const input = field('候補を空白か読点で区切る', getSelection().toString().trim() || 'ラーメン カレー 定食 そば パン');
input.addEventListener('keydown', e => e.stopPropagation());
const view = el('div', 'font:bold 30px sans-serif;text-align:center;min-height:48px;margin:6px 0', '？');
let timer = 0;
p.body.append(input, view, button('回す', () => {
  const list = input.value.split(/[\s、,，]+/).filter(Boolean);
  if (!list.length) return;
  clearTimeout(timer);
  let i = Math.floor(Math.random() * list.length);
  let wait = 50;
  const spin = () => {
    view.style.color = '#000';
    view.textContent = list[++i % list.length];
    wait *= 1.1 + Math.random() * 0.04;
    if (wait < 420) timer = setTimeout(spin, wait);
    else view.style.color = '#c62828';
  };
  spin();
}));
p.onStop(() => clearTimeout(timer));
