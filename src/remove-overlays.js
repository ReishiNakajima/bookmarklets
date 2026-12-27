// @name じゃま者消し
// @desc 追従ヘッダーや全面バナーをクリックで消す（Z で戻す、Esc で終了）
if (window.__bmRemoveStop) {
  window.__bmRemoveStop();
  return;
}
const undo = [];
const unlock = () => {
  for (const node of [document.documentElement, document.body]) {
    const s = getComputedStyle(node);
    if (/hidden|clip/.test(s.overflowY)) node.style.setProperty('overflow', 'auto', 'important');
    if (s.position === 'fixed') node.style.setProperty('position', 'static', 'important');
  }
};
unlock();
// showModal のダイアログは最前面に出て重ね表示より上になるので、先に閉じる
for (const d of document.querySelectorAll('dialog:modal')) {
  d.close();
  undo.push(() => d.showModal());
}

const { host, root } = overlay();
const layer = el('div', 'position:fixed;inset:0;cursor:crosshair');
const box = el('div', 'position:fixed;display:none;border:2px solid #e53935;background:rgba(229,57,53,.2);pointer-events:none;box-sizing:border-box');
const bar = el('div', 'position:fixed;left:50%;top:8px;transform:translateX(-50%);white-space:nowrap;background:rgba(0,0,0,.85);color:#fff;padding:6px 12px;border-radius:6px;font:13px/1.6 sans-serif;pointer-events:none', 'クリックで消す ／ Z：戻す ／ Esc：終了');
root.append(layer, box, bar);

let target = null;
const show = (x, y) => {
  target = document.elementsFromPoint(x, y).find(e => e !== host && e !== document.documentElement && e !== document.body) || null;
  box.style.display = target ? 'block' : 'none';
  if (!target) return;
  const r = target.getBoundingClientRect();
  box.style.left = r.left + 'px';
  box.style.top = r.top + 'px';
  box.style.width = r.width + 'px';
  box.style.height = r.height + 'px';
};
layer.addEventListener('mousemove', e => show(e.clientX, e.clientY));
layer.addEventListener('click', e => {
  e.stopPropagation();
  show(e.clientX, e.clientY);
  if (!target) return;
  const node = target;
  const before = node.getAttribute('style');
  node.style.setProperty('display', 'none', 'important');
  undo.push(() => before === null ? node.removeAttribute('style') : node.setAttribute('style', before));
  unlock();
  show(e.clientX, e.clientY);
});
const onKey = e => {
  if (e.key === 'Escape') stop();
  else if (e.key.toLowerCase() === 'z' && undo.length) undo.pop()();
  else return;
  e.preventDefault();
  e.stopImmediatePropagation();
};
const stop = () => {
  removeEventListener('keydown', onKey, true);
  host.remove();
  delete window.__bmRemoveStop;
};
addEventListener('keydown', onKey, true);
window.__bmRemoveStop = stop;
