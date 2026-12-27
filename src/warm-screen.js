// @name 夜の色
// @category 読みやすく
// @desc 画面に暖色をかけて、まぶしさを抑える。強さを選べる
const s = session('warm');
if (!s) return;
const veil = el('div', 'position:fixed;inset:0;pointer-events:none;background:#ff8a00;mix-blend-mode:multiply;opacity:.25');
s.host.style.mixBlendMode = 'multiply';
const bar = el('div', 'position:fixed;right:16px;top:16px;background:#333;border-radius:8px;padding:2px 8px 6px');
for (const [label, v] of [['弱', 0.12], ['中', 0.25], ['強', 0.45]]) bar.append(button(label, () => { veil.style.opacity = v; }));
bar.append(button('閉じる', s.stop));
s.root.append(veil, bar);
