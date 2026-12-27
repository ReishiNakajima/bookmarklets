// @name 表をコピー
// @category コピー
// @desc 表をクリックすると、表計算に貼れる形でコピー
const tables = [...document.querySelectorAll('table')].filter(t => t.offsetParent && t.rows.length > 1);
if (!tables.length) return toast('表が見つかりません');
const p = panel('copytable', '表をコピー（' + tables.length + ' 個）');
if (!p) return;
tables.forEach((t, i) => {
  const undo = restyle(t, { outline: '3px solid #1a66d6' });
  p.onStop(undo);
  const head = t.rows[0].textContent.trim().replace(/\s+/g, ' ').slice(0, 30);
  const row = el('div');
  row.append(copyButton((i + 1) + '：' + t.rows.length + ' 行', () => [...t.rows].map(r => [...r.cells].map(c => c.innerText.trim().replace(/\s+/g, ' ')).join('\t')).join('\n')), button('見る', () => t.scrollIntoView({ block: 'center' })), el('span', 'font-size:12px;color:#666;margin-left:6px', head));
  p.body.append(row);
});
