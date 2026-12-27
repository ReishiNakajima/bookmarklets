// @name 英単語の穴埋め
// @category 勉強・語学
// @desc 英文の長めの単語を伏せる。クリックで答え
const s = session('enblank');
if (!s) return;
const w = wrapText(/[A-Za-z]+|[^A-Za-z]+/g);
let n = 0;
for (const span of w.spans) {
  if (!/^[A-Za-z]{5,}$/.test(span.textContent) || Math.random() > 0.2) continue;
  n++;
  const word = span.textContent;
  span.textContent = word[0] + '_'.repeat(word.length - 1);
  span.style.cssText = 'border-bottom:2px solid #1a66d6;cursor:pointer';
  span.addEventListener('click', e => {
    e.preventDefault();
    span.textContent = word;
  });
}
s.onStop(w.unwrap);
toast(n + ' 語を伏せました。クリックで答え、もう一度押すと戻ります');
