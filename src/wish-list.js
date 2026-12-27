// @name ほしい物メモ
// @category 買い物
// @desc ほしい物をためて、熱が冷めたか後で見返す（そのサイトに保存）
const p = panel('wish', 'ほしい物メモ', 360);
if (!p) return;
const read = () => JSON.parse(localStorage.getItem('bm-wish') || '[]');
const write = list => localStorage.setItem('bm-wish', JSON.stringify(list));
const draw = () => {
  const list = read();
  p.body.replaceChildren(button('このページを足す', () => {
    write(read().concat({ t: document.title.slice(0, 80), u: location.href, d: Date.now() }));
    draw();
  }), ...list.map((x, i) => {
    const row = el('div', 'border-bottom:1px solid #ddd');
    const a = el('a', 'color:#1a66d6;display:block', x.t);
    a.href = x.u;
    row.append(a, el('span', 'font-size:12px;color:#666', Math.floor((Date.now() - x.d) / 86400000) + ' 日前'), button('消す', () => {
      write(read().filter((_, j) => j !== i));
      draw();
    }));
    return row;
  }));
};
draw();
