// @name 拾い読み補助
// @category 読みやすく
// @desc 語の頭を太くして目で追いやすくする（英文向き）
const s = session('bionic');
if (!s) return;
const w = wrapText(/[A-Za-z]+|[^A-Za-z]+/g);
for (const span of w.spans) {
  const t = span.textContent;
  if (!/^[A-Za-z]{2,}$/.test(t)) continue;
  const n = Math.ceil(t.length * 0.45);
  const b = el('b', 'font-weight:800', t.slice(0, n));
  span.textContent = t.slice(n);
  span.prepend(b);
}
s.onStop(w.unwrap);
toast('もう一度押すか Esc で戻ります');
