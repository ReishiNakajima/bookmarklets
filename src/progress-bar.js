// @name 読了バー
// @category あとで読む
// @desc 上端に読んだ割合と残り時間を出す
const s = session('progress');
if (!s) return;
const total = mainNode().innerText.replace(/\s/g, '').length / 500;
const bar = el('div', 'position:fixed;left:0;top:0;height:5px;width:0;background:#e53935;pointer-events:none');
const label = el('div', 'position:fixed;right:8px;top:8px;background:rgba(0,0,0,.75);color:#fff;border-radius:6px;padding:1px 8px;font:12px/1.6 sans-serif;pointer-events:none');
s.root.append(bar, label);
const update = () => {
  const d = document.scrollingElement;
  const r = Math.min(1, d.scrollTop / Math.max(1, d.scrollHeight - innerHeight));
  bar.style.width = r * 100 + 'vw';
  label.textContent = Math.round(r * 100) + '%・残り約 ' + Math.ceil(total * (1 - r)) + ' 分';
};
addEventListener('scroll', update, true);
s.onStop(() => removeEventListener('scroll', update, true));
update();
