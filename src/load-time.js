// @name 読み込みの速さ
// @category 開発・調査
// @desc 表示までの時間と、重いファイルの一覧
const p = panel('loadtime', '読み込みの速さ', 440);
if (!p) return;
const nav = performance.getEntriesByType('navigation')[0];
const res = performance.getEntriesByType('resource');
const ms = v => Math.round(v) + ' ms';
const kb = v => v ? Math.round(v / 1024) + ' KB' : '大きさ不明';
if (nav) p.body.append(el('div', 'white-space:pre-line', ['サーバーの応答：' + ms(nav.responseStart), 'HTMLの解析完了：' + ms(nav.domContentLoadedEventEnd), '読み込み完了：' + ms(nav.loadEventEnd), 'ファイル数：' + res.length + '　合計 ' + kb(res.reduce((a, r) => a + r.transferSize, 0))].join('\n')));
const table = (title, list) => p.body.append(el('b', 'display:block;margin-top:8px', title), ...list.map(r => el('div', 'font:12px monospace;word-break:break-all;border-bottom:1px solid #ddd', ms(r.duration) + '　' + kb(r.transferSize) + '　' + (r.name.split('?')[0].split('/').pop() || r.name).slice(0, 60))));
table('遅い順', [...res].sort((a, b) => b.duration - a.duration).slice(0, 8));
table('大きい順', [...res].sort((a, b) => b.transferSize - a.transferSize).slice(0, 8));
