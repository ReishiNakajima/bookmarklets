// @name 付箋
// @category 画面の片付け
// @desc ページに付箋メモを貼る。同じページで押すとまた出る（もう一度押すと隠す）
if (window.__bmStickyStop) {
  window.__bmStickyStop();
  return;
}
// そのサイトの localStorage に、ページ別で保存する。大事なことや秘密は書かない
const KEY = 'bm-sticky:' + location.pathname + location.search;
let notes = [];
try {
  notes = JSON.parse(localStorage.getItem(KEY)) || [];
} catch (e) {}
const save = () => {
  try {
    if (notes.length) localStorage.setItem(KEY, JSON.stringify(notes));
    else localStorage.removeItem(KEY);
  } catch (e) {
    toast('このページでは付箋を保存できません');
  }
};
const { host, root } = overlay();
// 付箋はページと一緒にスクロールする
host.style.position = 'absolute';
// 付箋に打った文字が、ページのショートカットに届かないようにする
for (const type of ['keydown', 'keyup', 'keypress']) host.addEventListener(type, e => e.stopPropagation());
const draw = note => {
  const card = el('div', 'position:absolute;width:200px;background:#fff59d;color:#000;border-radius:4px;box-shadow:0 3px 12px rgba(0,0,0,.35);font:13px/1.6 sans-serif');
  card.style.left = note.x + 'px';
  card.style.top = note.y + 'px';
  const head = el('div', 'display:flex;justify-content:space-between;background:#fdd835;padding:2px 8px;cursor:move;user-select:none;border-radius:4px 4px 0 0', '付箋');
  const del = el('span', 'cursor:pointer', '×');
  const text = el('textarea', 'display:block;width:100%;height:100px;box-sizing:border-box;border:0;background:transparent;color:#000;padding:6px 8px;font:13px/1.6 sans-serif;resize:vertical;outline:0');
  text.value = note.text;
  text.addEventListener('input', () => {
    note.text = text.value;
    save();
  });
  del.addEventListener('click', () => {
    notes = notes.filter(n => n !== note);
    card.remove();
    save();
  });
  head.addEventListener('pointerdown', e => {
    if (e.target === del) return;
    const dx = e.pageX - note.x;
    const dy = e.pageY - note.y;
    head.setPointerCapture(e.pointerId);
    head.onpointermove = m => {
      note.x = Math.max(0, m.pageX - dx);
      note.y = Math.max(0, m.pageY - dy);
      card.style.left = note.x + 'px';
      card.style.top = note.y + 'px';
    };
    head.onpointerup = () => {
      head.onpointermove = null;
      save();
    };
  });
  head.append(del);
  card.append(head, text);
  root.append(card);
  return text;
};
const add = () => {
  const n = notes.length % 5;
  const note = { x: scrollX + innerWidth - 240 - n * 24, y: scrollY + 80 + n * 24, text: '' };
  notes.push(note);
  draw(note).focus();
  save();
};
notes.forEach(draw);
const bar = el('div', 'position:fixed;left:16px;bottom:16px;display:flex;gap:6px');
const button = (label, onClick) => {
  const b = el('button', 'padding:6px 12px;cursor:pointer;border:1px solid #888;border-radius:6px;background:#fff;color:#000;font:13px sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.3)', label);
  b.addEventListener('click', onClick);
  return b;
};
const stop = () => {
  host.remove();
  delete window.__bmStickyStop;
};
bar.append(button('＋ 付箋を足す', add), button('隠す', stop));
root.append(bar);
window.__bmStickyStop = stop;
if (!notes.length) add();
