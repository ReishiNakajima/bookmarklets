// @name タイピング練習
// @category ゲーム
// @desc 今のページの文章がお題。最大5問を打ち終えるまでの速さを測る（Esc で終了）
if (window.__bmTypeStop) {
  window.__bmTypeStop();
  return;
}
// 打ちやすい長さの文を選ぶ。全角と半角、空白の違いは無視して比べる
const pool = [...new Set(sentences(getSelection().toString().trim() || mainNode().innerText))].filter(s => s.length >= 8 && s.length <= 60);
if (!pool.length) {
  toast('お題にできる長さの文がありません');
  return;
}
const list = pool.map(s => ({ s, r: Math.random() })).sort((a, b) => a.r - b.r).slice(0, 5).map(x => x.s);
const norm = s => s.normalize('NFKC').replace(/\s+/g, '');
const { host, root } = overlay();
const back = el('div', 'position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center');
const card = el('div', 'width:min(680px,92vw);box-sizing:border-box;background:#fff;color:#000;border-radius:12px;padding:20px 24px;font:14px/1.7 sans-serif');
const status = el('div', 'color:#666');
const target = el('div', 'font:20px/1.9 sans-serif;margin:8px 0;word-break:break-all');
const input = el('input', 'width:100%;box-sizing:border-box;font:18px sans-serif;padding:6px 8px;border:1px solid #888;border-radius:6px;background:#fff;color:#000');
input.autocomplete = 'off';
input.spellcheck = false;
const close = el('button', 'margin-top:10px;cursor:pointer', '閉じる');
card.append(status, target, input, close);
back.append(card);
root.append(back);
let index = 0;
let start = 0;
let total = 0;
// 合っている先頭部分を緑にする
const draw = () => {
  const chars = [...list[index]];
  const typed = norm(input.value);
  let ok = 0;
  while (ok < chars.length && typed.startsWith(norm(chars.slice(0, ok + 1).join('')))) ok++;
  target.replaceChildren(el('span', 'color:#2e7d32', chars.slice(0, ok).join('')), el('span', '', chars.slice(ok).join('')));
  status.textContent = (index + 1) + ' / ' + list.length + ' 問';
};
const check = () => {
  if (!start && input.value) start = Date.now();
  draw();
  if (norm(input.value) !== norm(list[index])) return;
  total += [...list[index]].length;
  input.value = '';
  if (++index < list.length) {
    draw();
    return;
  }
  const sec = Math.max(1, (Date.now() - start) / 1000);
  status.textContent = '結果';
  target.textContent = total + ' 字を ' + sec.toFixed(1) + ' 秒（1分あたり ' + Math.round(total / sec * 60) + ' 字）';
  input.remove();
};
const stop = () => {
  host.remove();
  delete window.__bmTypeStop;
};
input.addEventListener('input', check);
close.addEventListener('click', stop);
for (const type of ['keydown', 'keyup', 'keypress']) {
  host.addEventListener(type, e => {
    e.stopPropagation();
    if (type === 'keydown' && e.key === 'Escape' && !e.isComposing) stop();
  });
}
window.__bmTypeStop = stop;
draw();
input.focus();
