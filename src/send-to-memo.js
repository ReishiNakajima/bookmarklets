// @name X風メモへ送る
// @category 私用
// @desc 選択文・タイトル・URL を X風メモの入力欄に入れる（投稿は自分で押す）
// X風メモの投稿は 280 字まで。タイトル・選択文・URL が改行でつながり、URL も1文字ずつ数えられる
const MAX = 280;
const url = location.href;
const cut = (s, n) => [...s].length <= n ? s : n > 1 ? [...s].slice(0, n - 1).join('') + '…' : '';
const sel = getSelection().toString().trim();
const title = cut(document.title, MAX - [...url].length - 1);
const text = cut(sel, MAX - [...url].length - (title ? [...title].length + 1 : 0) - 1);
const q = new URLSearchParams();
if (title) q.set('title', title);
if (text) q.set('text', text);
q.set('url', url);
if ([...url].length > MAX) toast('URL だけで 280 字を超えるので、投稿する前に削ってください');
else if (title !== document.title || text !== sel) toast('280 字に収まるように切りました');
window.open('https://x-style-memo.reishi-nakajima.workers.dev/?' + q, '_blank', 'noopener');
