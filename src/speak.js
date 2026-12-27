// @name 読み上げ
// @category 読みやすく
// @desc 選択した文章か本文を声で読む。速さを変えられる（もう一度押すと停止）
if (window.__bmSpeakStop) {
  window.__bmSpeakStop();
  return;
}
// 長い文章を一度に渡すと途中で止まることがあるので、文ごとに読む
const list = sentences(getSelection().toString().trim() || mainNode().innerText);
if (!list.length) {
  toast('読む文章がありません');
  return;
}
const { host, root } = overlay();
const panel = el('div', 'position:fixed;right:16px;bottom:16px;width:280px;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:10px 12px;font:13px/1.7 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
const now = el('div', 'max-height:5em;overflow:hidden;margin-bottom:6px');
let index = 0;
let rate = 1.2;
let run = 0;
let paused = false;
const read = () => {
  const id = ++run;
  speechSynthesis.cancel();
  if (index >= list.length) {
    stop();
    return;
  }
  now.textContent = (index + 1) + '/' + list.length + '　' + list[index];
  const u = new SpeechSynthesisUtterance(list[index]);
  u.lang = /[ぁ-んァ-ヶ一-龠]/.test(list[index]) ? 'ja-JP' : 'en-US';
  u.rate = rate;
  u.onend = () => {
    if (id === run && !paused) {
      index++;
      read();
    }
  };
  speechSynthesis.speak(u);
};
const button = (label, onClick) => {
  const b = el('button', 'margin-right:6px;cursor:pointer', label);
  b.addEventListener('click', () => onClick(b));
  return b;
};
const speed = el('select', 'cursor:pointer');
for (const r of [0.8, 1, 1.2, 1.5, 2]) {
  const o = el('option', '', r + '倍');
  o.value = r;
  o.selected = r === rate;
  speed.append(o);
}
speed.addEventListener('change', () => {
  rate = +speed.value;
  if (!paused) read();
});
// 一時停止は文の頭から読み直す方式（声によっては pause が効かないため）
const toggle = button('一時停止', b => {
  paused = !paused;
  b.textContent = paused ? '再開' : '一時停止';
  if (paused) {
    run++;
    speechSynthesis.cancel();
  } else read();
});
const stop = () => {
  run++;
  speechSynthesis.cancel();
  removeEventListener('pagehide', stop);
  host.remove();
  delete window.__bmSpeakStop;
};
panel.append(now, toggle, button('次の文', () => {
  index++;
  paused = false;
  toggle.textContent = '一時停止';
  read();
}), button('停止', stop), speed);
root.append(panel);
addEventListener('pagehide', stop);
window.__bmSpeakStop = stop;
read();
