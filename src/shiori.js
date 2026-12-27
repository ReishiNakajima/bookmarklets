// @name しおり
// @category あとで読む
// @desc 読んだ位置を覚える。同じページでもう一度押すとそこへ戻る
if (window.__bmShioriStop) {
  window.__bmShioriStop();
  return;
}
// サイトごとの localStorage に、ページ別で保存する（サイトのデータを消すと消える）
const KEY = 'bm-shiori:' + location.pathname + location.search;
const max = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
const save = () => {
  try {
    localStorage.setItem(KEY, String(scrollY / max()));
    toast('しおりを挟みました（' + Math.round(scrollY / max() * 100) + '% の位置）');
  } catch (e) {
    toast('このページではしおりを保存できません');
  }
};
let saved = null;
try {
  saved = localStorage.getItem(KEY);
} catch (e) {}
if (saved === null) {
  save();
  return;
}
scrollTo({ top: +saved * max(), behavior: 'smooth' });
const { host, root } = overlay();
const panel = el('div', 'position:fixed;right:16px;top:16px;background:#fff;color:#000;border:1px solid #888;border-radius:8px;padding:8px 12px;font:13px/1.8 sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.3);white-space:nowrap');
const stop = () => {
  host.remove();
  delete window.__bmShioriStop;
};
const button = (label, onClick) => {
  const b = el('button', 'margin:4px 6px 0 0;cursor:pointer', label);
  b.addEventListener('click', () => {
    onClick();
    stop();
  });
  return b;
};
panel.append(
  el('div', '', 'しおりの位置へ戻りました'),
  button('戻る前の位置に挟み直す', ((y) => () => {
    scrollTo(0, y);
    save();
  })(scrollY)),
  button('外す', () => {
    localStorage.removeItem(KEY);
    toast('しおりを外しました');
  }),
  button('閉じる', () => {}),
);
root.append(panel);
window.__bmShioriStop = stop;
