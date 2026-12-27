// @name エラーを画面に出す
// @category 開発・調査
// @desc 押した後のエラーと警告を画面に表示（スマホの確認に便利）
const p = panel('console', 'エラーと警告', 440);
if (!p) return;
const list = el('div', 'font:12px monospace;max-height:50vh;overflow:auto;word-break:break-all');
list.append(el('div', 'color:#666', 'この画面を開いた後の分を表示します'));
const add = (color, args) => list.append(el('div', 'border-bottom:1px solid #ddd;color:' + color, args.map(a => {
  try {
    return a instanceof Error ? a.message : typeof a === 'object' ? JSON.stringify(a) : String(a);
  } catch (e) {
    return String(a);
  }
}).join(' ').slice(0, 500)));
const originals = {};
for (const [name, color] of [['error', '#c62828'], ['warn', '#b26a00'], ['log', '#000']]) {
  originals[name] = console[name];
  console[name] = (...args) => {
    add(color, args);
    originals[name].apply(console, args);
  };
}
const onError = e => add('#c62828', [e.message || '読み込み失敗：' + (e.target.src || e.target.href), e.filename ? e.filename.split('/').pop() + ':' + e.lineno : '']);
const onReject = e => add('#c62828', ['未処理の拒否：', e.reason]);
addEventListener('error', onError, true);
addEventListener('unhandledrejection', onReject);
p.onStop(() => {
  Object.assign(console, originals);
  removeEventListener('error', onError, true);
  removeEventListener('unhandledrejection', onReject);
});
p.body.append(list);
