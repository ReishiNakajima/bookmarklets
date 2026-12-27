// @name 文字探し
// @category ゲーム
// @desc ページの中の1字が似た別の字にすり替わる。見つけてクリック（Esc で終了）
const s = session('odd');
if (!s) return;
const PAIRS = ['大犬太', '人入', '土士', '未末', '日目', '白自', '力刀', '王玉', '木本', '問間', 'ソン', 'シツ', 'ねれわ', 'はほ', 'るろ', 'ぬめ'];
const { spans, unwrap } = wrapText(/[\s\S]/gu, true);
const seen = span => {
  const r = span.getBoundingClientRect();
  return r.width && r.top > 40 && r.bottom < innerHeight && span.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
};
const targets = spans.filter(x => PAIRS.some(p => p.includes(x.textContent)) && seen(x));
if (!targets.length) {
  unwrap();
  s.stop();
  toast('すり替えられる字が画面にありません（日本語の文章があるところで試してください）');
  return;
}
const span = targets[Math.floor(Math.random() * targets.length)];
const original = span.textContent;
const others = [...PAIRS.find(p => p.includes(original))].filter(c => c !== original);
span.textContent = others[Math.floor(Math.random() * others.length)];
const start = Date.now();
const bar = el('div', 'position:fixed;left:50%;top:8px;transform:translateX(-50%);white-space:nowrap;background:rgba(0,0,0,.85);color:#fff;padding:6px 12px;border-radius:6px;font:13px/1.6 sans-serif', 'どこか1字がすり替わっています。クリックしてね');
let undo = null;
const found = e => {
  e.preventDefault();
  e.stopPropagation();
  if (undo) return;
  undo = restyle(span, { background: '#ffeb3b', color: '#d32f2f', outline: '3px solid #d32f2f' });
  bar.textContent = '正解！ ' + ((Date.now() - start) / 1000).toFixed(1) + ' 秒（' + original + ' → ' + span.textContent + '） Esc で終了';
};
span.addEventListener('click', found, true);
bar.append(button('ヒント', () => span.scrollIntoView({ block: 'center' }) || toast('画面の' + (span.getBoundingClientRect().top < innerHeight / 2 ? '上' : '下') + '半分にあります')), button('やめる', s.stop));
s.root.append(bar);
s.onStop(() => {
  if (undo) undo();
  span.removeEventListener('click', found, true);
  span.textContent = original;
  unwrap();
});
