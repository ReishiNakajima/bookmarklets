// @name 日程候補づくり
// @category 仕事・日程
// @desc カレンダーで日を選ぶと「1/5(火) 14:00〜15:00」の一覧ができる（土日祝は色分け）
const p = panel('slots', '日程候補づくり', 320);
if (!p) return;
const from = field('開始', '14:00', '80px');
const to = field('終了', '15:00', '80px');
for (const f of [from, to]) f.addEventListener('keydown', e => e.stopPropagation());
const out = area('日を押すとここに入ります', '', 120);
const grid = el('div');
let month = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
const draw = () => {
  const y = month.getFullYear();
  const m = month.getMonth();
  const table = el('div', 'display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center');
  for (const w of '日月火水木金土') table.append(el('div', 'font-size:12px', w));
  for (let i = 0; i < month.getDay(); i++) table.append(el('div'));
  for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
    const day = new Date(y, m, d);
    const b = el('button', 'padding:4px 0;cursor:pointer;border:1px solid #ccc;border-radius:4px;color:#000;background:' + (isOff(day) ? '#ffe0e0' : '#fff'), String(d));
    b.title = holidays(y).get(m + 1 + '/' + d) || '';
    b.addEventListener('click', () => {
      out.value += (out.value ? '\n' : '') + '・' + dayLabel(day) + ' ' + from.value + '〜' + to.value;
    });
    table.append(b);
  }
  grid.replaceChildren(button('‹ 前の月', () => { month = new Date(y, m - 1, 1); draw(); }), el('b', 'margin:0 8px', y + '年' + (m + 1) + '月'), button('次の月 ›', () => { month = new Date(y, m + 1, 1); draw(); }), table);
};
draw();
p.body.append(grid, from, el('span', '', '〜'), to, out, button('消す', () => { out.value = ''; }), copyButton('コピー', () => out.value), copyButton('お伺い文ごとコピー', () => '下記の日程でご都合はいかがでしょうか。\n' + out.value + '\nよろしくお願いいたします。'));
