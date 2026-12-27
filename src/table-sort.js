// @name 表の並べ替え
// @category 数字と時間
// @desc 表の見出しをクリックすると並べ替える（もう一度押すか Esc で元の順に戻る）
// 数字（カンマや単位付きも）は大きさで、それ以外は文字の順で比べる
function compare(a, b) {
  const num = t => {
    const m = t.normalize('NFKC').replace(/,/g, '').replace(/[▲△−]/g, '-').match(/^[^\d-]{0,2}(-?\d+(?:\.\d+)?)(?![\d/:-])/);
    return m ? +m[1] : null;
  };
  const x = num(a.trim());
  const y = num(b.trim());
  if (x !== null && y !== null) return x - y;
  return a.trim().localeCompare(b.trim(), 'ja', { numeric: true });
}

// ---- 実行
const s = session('sort');
if (!s) return;
let count = 0;
for (const table of document.querySelectorAll('table')) {
  const rows = [...table.rows];
  // セルが結合された表は、並べ替えると崩れるので対象外
  if (rows.length < 3 || rows.some(r => [...r.cells].some(c => c.rowSpan > 1 || c.colSpan > 1))) continue;
  const header = rows[0];
  const data = rows.slice(1).filter(r => r.parentElement.tagName !== 'TFOOT' && r.querySelector('td'));
  if (data.length < 2) continue;
  count++;
  // 元の位置を目印で控えて、終了時に戻す
  const marks = data.map(r => {
    const mark = document.createComment('bm');
    r.before(mark);
    return mark;
  });
  const anchor = document.createComment('bm-end');
  data[data.length - 1].after(anchor);
  let column = -1;
  let asc = true;
  const listeners = [...header.cells].map((cell, i) => {
    const undo = restyle(cell, { cursor: 'pointer', outline: '2px dashed #1a66d6', 'outline-offset': '-2px' });
    const onClick = e => {
      e.preventDefault();
      e.stopPropagation();
      asc = column === i ? !asc : true;
      column = i;
      const text = r => (r.cells[i] ? r.cells[i].textContent : '');
      const sorted = [...data].sort((a, b) => compare(text(a), text(b)) * (asc ? 1 : -1));
      for (const r of sorted) anchor.before(r);
    };
    cell.addEventListener('click', onClick, true);
    return () => {
      cell.removeEventListener('click', onClick, true);
      undo();
    };
  });
  s.onStop(() => {
    listeners.forEach(f => f());
    data.forEach((r, i) => marks[i].replaceWith(r));
    anchor.remove();
  });
}
if (!count) {
  s.stop();
  toast('並べ替えられる表がありません');
  return;
}
toast(count + ' 個の表で、点線の見出しをクリックすると並べ替わります');
