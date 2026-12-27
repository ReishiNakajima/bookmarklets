// @name 上司が来た
// @category あそび
// @desc 画面が一瞬で表計算らしい画面になり、動画や音も止まる（Esc で戻る）
if (window.__bmBossStop) {
  window.__bmBossStop();
  return;
}
const playing = [...document.querySelectorAll('video,audio')].filter(v => !v.paused);
playing.forEach(v => v.pause());
if (window.speechSynthesis) speechSynthesis.cancel();
const title = document.title;
document.title = '予算管理表_下期.xlsx';
const { host, root } = overlay();
const screen = el('div', 'position:fixed;inset:0;overflow:hidden;background:#fff;color:#222;font:13px/1 sans-serif');
screen.append(
  el('div', 'background:#1f5c99;color:#fff;padding:10px 12px', '予算管理表_下期.xlsx'),
  el('div', 'background:#f3f3f3;border-bottom:1px solid #ccc;padding:8px 12px;word-spacing:14px', 'ファイル 編集 表示 挿入 書式 データ ツール ヘルプ'),
  el('div', 'border-bottom:1px solid #ccc;padding:6px 12px', 'fx　=SUM(C3:C20)'),
);
const table = el('table', 'border-collapse:collapse;width:100%;table-layout:fixed');
const COLS = ['', 'A', 'B', 'C', 'D', 'E', 'F', 'G'];
const HEAD = ['部門', '科目', '10月', '11月', '12月', '合計', '備考'];
const DEPTS = ['営業部', '開発部', '総務部', '企画部'];
const ITEMS = ['交通費', '会議費', '消耗品費', '通信費', '研修費'];
const row = (cells, css) => {
  const tr = el('tr');
  cells.forEach((c, i) => tr.append(el('td', 'border:1px solid #ddd;padding:6px 8px;white-space:nowrap;overflow:hidden;' + (i === 0 ? 'width:44px;background:#f3f3f3;text-align:center;' : css || (typeof c === 'number' ? 'text-align:right;' : '')), typeof c === 'number' ? c.toLocaleString() : c)));
  table.append(tr);
};
row(COLS, 'background:#f3f3f3;text-align:center');
row([1, ...HEAD], 'background:#dce8f5;font-weight:bold');
for (let n = 2; n <= Math.ceil(innerHeight / 27); n++) {
  const v = [1, 2, 3].map(() => Math.round(20 + Math.random() * 400) * 100);
  row([n, DEPTS[Math.floor((n - 2) / ITEMS.length) % DEPTS.length], ITEMS[(n - 2) % ITEMS.length], ...v, v[0] + v[1] + v[2], n % 7 === 0 ? '要確認' : '']);
}
screen.append(table);
root.append(screen);
const onKey = e => {
  if (e.key !== 'Escape') return;
  e.preventDefault();
  stop();
};
const stop = () => {
  removeEventListener('keydown', onKey, true);
  host.remove();
  document.title = title;
  playing.forEach(v => v.play().catch(() => {}));
  delete window.__bmBossStop;
};
addEventListener('keydown', onKey, true);
window.__bmBossStop = stop;
