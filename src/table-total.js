// @name 表の列を合計
// @category 仕事・表と入力
// @desc 表をクリックして、数字の列ごとの合計・平均を出す
const s = session('ttotal');
if (!s) return;
toast('合計したい表をクリックしてください（Esc で終了）');
const onClick = ev => {
  const table = ev.target.closest && ev.target.closest('table');
  if (!table) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  const rows = [...table.rows].map(r => [...r.cells].map(c => c.innerText.trim()));
  const out = [];
  for (let i = 0; i < Math.max(...rows.map(r => r.length)); i++) {
    const nums = rows.map(r => (r[i] || '').normalize('NFKC').replace(/[,¥円%\s]/g, '').replace(/^[▲△]/, '-')).filter(v => /^-?\d+(\.\d+)?$/.test(v)).map(Number);
    if (!nums.length) continue;
    const sum = nums.reduce((a, b) => a + b, 0);
    out.push((rows[0][i] || (i + 1) + '列目') + '：合計 ' + sum.toLocaleString('ja-JP') + '／平均 ' + (Math.round(sum / nums.length * 100) / 100).toLocaleString('ja-JP') + '（' + nums.length + ' 件）');
  }
  s.stop();
  listPanel('ttotalresult', '列の合計', out, '数字の列がありません');
};
addEventListener('click', onClick, true);
s.onStop(() => removeEventListener('click', onClick, true));
