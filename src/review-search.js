// @name 評判を調べる
// @category 買い物
// @desc 商品名の「評判」「壊れた」「後悔」などで検索
const q = selected('商品名', document.title.slice(0, 40)).slice(0, 60);
if (!q) return;
const p = panel('reviews', '評判を調べる', 280);
if (!p) return;
for (const k of ['評判', '欠点', '後悔', '壊れた', '比較', '型落ち']) p.body.append(openButton(k, 'https://www.google.com/search?q=' + encodeURIComponent(q + ' ' + k)));
