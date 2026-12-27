// @name リンクをまとめて開く
// @category 仕事・時短
// @desc 選んだ範囲のリンクやURLを一度に開く
const sel = getSelection();
const links = [...document.querySelectorAll('a[href]')].filter(a => sel.rangeCount && !sel.isCollapsed && sel.containsNode(a, true)).map(a => a.href);
const urls = [...new Set(links.concat(sel.toString().match(/https?:\/\/[^\s"'<>）」]+/g) || []))].filter(u => /^https?:/.test(u));
if (!urls.length) return toast('リンクやURLを含む範囲を選んでから押してください');
const p = panel('openlinks', urls.length + ' 件を開く', 420);
if (!p) return;
for (const u of urls.slice(0, 50)) p.body.append(el('div', 'word-break:break-all;font-size:12px', u));
p.foot.append(button('全部開く', () => {
  urls.slice(0, 20).forEach(u => window.open(u, '_blank', 'noopener'));
  toast('開きました（ブロックされたら、このサイトのポップアップを許可してください）');
}));
