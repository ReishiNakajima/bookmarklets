// @name リンク一覧
// @category コピー
// @desc ページ内のリンクを一覧にしてコピー（語で絞れる）
const p = panel('linklist', 'リンク一覧', 420);
if (!p) return;
const seen = new Map();
for (const a of document.querySelectorAll('a[href]')) {
  if (!/^https?:/.test(a.href) || seen.has(a.href)) continue;
  seen.set(a.href, a.textContent.trim().replace(/\s+/g, ' ') || a.href);
}
const q = field('語で絞る');
const list = el('div', 'max-height:55vh;overflow:auto;margin-top:6px');
let shown = [];
const draw = () => {
  shown = [...seen].filter(([u, t]) => (u + t).toLowerCase().includes(q.value.toLowerCase()));
  list.replaceChildren(...shown.slice(0, 300).map(([u, t]) => {
    const a = el('a', 'display:block;color:#1a66d6;overflow:hidden;white-space:nowrap;text-overflow:ellipsis', t);
    a.href = u;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }));
};
q.addEventListener('input', draw);
draw();
p.body.append(q, list, copyButton('一覧をコピー', () => shown.map(([u, t]) => t + '\t' + u).join('\n')));
