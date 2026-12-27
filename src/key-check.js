// @name キーの情報
// @category 開発・調査
// @desc 押したキーの key・code を表示
const s = session('keys');
if (!s) return;
const view = el('div', 'position:fixed;left:50%;top:30%;transform:translateX(-50%);background:rgba(0,0,0,.85);color:#fff;border-radius:10px;padding:16px 24px;font:16px/1.8 monospace;white-space:pre;text-align:center', 'キーを押してください（Esc で終了）');
s.root.append(view);
const onKey = e => {
  if (e.key === 'Escape') return;
  e.preventDefault();
  e.stopImmediatePropagation();
  const mods = ['ctrl', 'shift', 'alt', 'meta'].filter(m => e[m + 'Key']).join(' + ');
  view.textContent = 'key：' + (e.key === ' ' ? '(space)' : e.key) + '\ncode：' + e.code + '\nkeyCode：' + e.keyCode + (mods ? '\n修飾：' + mods : '');
};
addEventListener('keydown', onKey, true);
s.onStop(() => removeEventListener('keydown', onKey, true));
