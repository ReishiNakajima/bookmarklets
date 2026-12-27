// @name チェックを一括
// @category 仕事・表と入力
// @desc ページのチェックボックスを全部付ける・外す・反転
const boxes = () => [...document.querySelectorAll('input[type=checkbox]')].filter(e => e.offsetParent && !e.disabled);
if (!boxes().length) return toast('チェックボックスがありません');
const p = panel('checkall', 'チェックを一括（' + boxes().length + '）', 280);
if (!p) return;
const set = f => boxes().forEach(e => { if (e.checked !== f(e)) e.click(); });
p.body.append(button('全部付ける', () => set(() => true)), button('全部外す', () => set(() => false)), button('反転', () => set(e => !e.checked)));
