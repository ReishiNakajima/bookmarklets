// @name サイコロ
// @category 演出
// @desc サイコロやコインを振る
const p = panel('dice', 'サイコロ', 250);
if (!p) return;
const view = el('div', 'font:bold 56px sans-serif;text-align:center;min-height:80px', '🎲');
const roll = n => Math.floor(Math.random() * n);
p.body.append(view, button('1個', () => { view.textContent = '⚀⚁⚂⚃⚄⚅'[roll(6)]; }), button('2個', () => { view.textContent = '⚀⚁⚂⚃⚄⚅'[roll(6)] + '⚀⚁⚂⚃⚄⚅'[roll(6)]; }), button('コイン', () => { view.textContent = roll(2) ? '表' : '裏'; }), button('1〜100', () => { view.textContent = 1 + roll(100); }));
