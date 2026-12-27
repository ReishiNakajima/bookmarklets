// @name まとめて検索
// @category 調べる
// @desc 選んだ語を Google・Wikipedia・Amazon・ヨドバシなどで調べるリンクを並べる
if (window.__bmSearchStop) {
  window.__bmSearchStop();
  return;
}
const word = getSelection().toString().replace(/\s+/g, ' ').trim() || (prompt('調べる語') || '').trim();
if (!word) return;
const q = encodeURIComponent(word);
const SITES = [
  ['Google', 'https://www.google.com/search?q='],
  ['ニュース', 'https://www.google.com/search?tbm=nws&q='],
  ['Wikipedia', 'https://ja.wikipedia.org/w/index.php?search='],
  ['Amazon', 'https://www.amazon.co.jp/s?k='],
  ['ヨドバシ', 'https://www.yodobashi.com/?word='],
  ['YouTube', 'https://www.youtube.com/results?search_query='],
  ['X', 'https://x.com/search?q='],
];
const { host, root } = overlay();
const panel = el('div', 'position:fixed;right:16px;top:16px;width:220px;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:10px 12px;font:14px/1.6 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
panel.append(el('div', 'font-weight:bold;word-break:break-all;margin-bottom:4px', [...word].slice(0, 60).join('')));
for (const [name, url] of SITES) {
  const a = el('a', 'display:block;padding:4px 0;color:#1a66d6;text-decoration:none', name);
  a.href = url + q;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  panel.append(a);
}
const close = el('button', 'margin-top:6px;cursor:pointer', '閉じる');
panel.append(close);
root.append(panel);
const stop = () => {
  removeEventListener('keydown', onKey, true);
  host.remove();
  delete window.__bmSearchStop;
};
const onKey = e => {
  if (e.key === 'Escape') stop();
};
close.addEventListener('click', stop);
addEventListener('keydown', onKey, true);
window.__bmSearchStop = stop;
