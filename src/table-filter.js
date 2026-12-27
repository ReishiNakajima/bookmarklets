// @name 表を絞り込む
// @category 仕事・表と入力
// @desc ページの表を、入力した語を含む行だけにする
const rows = [...document.querySelectorAll('table tr')].filter(r => !r.querySelector('th') && r.closest('table').rows.length > 1);
if (!rows.length) return toast('表がありません');
const p = panel('tfilter', '表を絞り込む', 300);
if (!p) return;
const q = field('語（空白で複数、-語 で除外）', '');
const info = el('div', 'font-size:12px');
const before = rows.map(r => r.style.display);
q.addEventListener('keydown', e => e.stopPropagation());
q.addEventListener('input', () => {
  const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
  let n = 0;
  rows.forEach(r => {
    const t = r.textContent.toLowerCase();
    const ok = words.every(w => w[0] === '-' && w.length > 1 ? !t.includes(w.slice(1)) : t.includes(w));
    r.style.display = ok ? '' : 'none';
    n += ok;
  });
  info.textContent = n + ' / ' + rows.length + ' 行';
});
p.onStop(() => rows.forEach((r, i) => { r.style.display = before[i]; }));
p.body.append(q, info);
q.focus();
