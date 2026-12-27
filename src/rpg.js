// @name RPG会話
// @category あそび
// @desc 本文がゲームの会話ウィンドウに1文ずつ出る（クリックで次へ、Esc で終了）
if (window.__bmRpgStop) {
  window.__bmRpgStop();
  return;
}
const list = sentences(getSelection().toString().trim() || mainNode().innerText);
if (!list.length) {
  toast('会話にする文章がありません');
  return;
}
const { host, root } = overlay();
const back = el('div', 'position:fixed;inset:0;background:rgba(0,0,0,.35);cursor:pointer');
const frame = el('div', 'position:fixed;left:50%;bottom:32px;transform:translateX(-50%);width:min(720px,92vw);box-sizing:border-box;background:#000;color:#fff;border:4px solid #fff;border-radius:12px;box-shadow:0 0 0 4px #000;padding:18px 24px;font:19px/1.9 monospace');
const name = el('div', 'position:absolute;top:-18px;left:20px;background:#000;border:3px solid #fff;border-radius:6px;padding:0 12px;font-size:14px;max-width:70%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis', document.title || 'ページ');
const message = el('div', 'min-height:5.7em;word-break:break-all');
const foot = el('div', 'text-align:right;font-size:12px;color:#bbb');
frame.append(name, message, foot);
root.append(back, frame);
let index = 0;
let shown = 0;
let timer = 0;
const chars = () => [...list[index]];
const draw = () => {
  message.textContent = chars().slice(0, shown).join('');
  const done = shown >= chars().length;
  foot.textContent = (index + 1) + ' / ' + list.length + (done ? '　▼' : '');
  if (done) clearInterval(timer);
};
const show = () => {
  clearInterval(timer);
  shown = 0;
  draw();
  timer = setInterval(() => {
    shown++;
    draw();
  }, 35);
};
// 表示の途中なら全部出す。出ていれば次の文へ
const next = () => {
  if (shown < chars().length) {
    shown = chars().length;
    draw();
  } else if (index < list.length - 1) {
    index++;
    show();
  } else stop();
};
const onKey = e => {
  if (e.key === 'Escape') stop();
  else if (e.key === 'Enter' || e.key === ' ') next();
  else return;
  e.preventDefault();
  e.stopImmediatePropagation();
};
const stop = () => {
  clearInterval(timer);
  removeEventListener('keydown', onKey, true);
  host.remove();
  delete window.__bmRpgStop;
};
back.addEventListener('click', next);
frame.addEventListener('click', next);
addEventListener('keydown', onKey, true);
window.__bmRpgStop = stop;
show();
