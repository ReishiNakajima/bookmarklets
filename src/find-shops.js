// @name 他の店でも探す
// @category 買い物
// @desc 選んだ商品名を各通販で探すボタンを並べる
const q = selected('商品名', document.title.slice(0, 60)).slice(0, 80);
if (!q) return;
const e = encodeURIComponent(q);
const p = panel('shops', '他の店でも探す', 300);
if (!p) return;
for (const [n, u] of [['Amazon', 'https://www.amazon.co.jp/s?k='], ['楽天市場', 'https://search.rakuten.co.jp/search/mall/'], ['Yahoo!ショッピング', 'https://shopping.yahoo.co.jp/search?p='], ['価格.com', 'https://www.google.com/search?q=site%3Akakaku.com+'], ['メルカリ', 'https://jp.mercari.com/search?keyword='], ['ヨドバシ', 'https://www.yodobashi.com/?word='], ['Google ショッピング', 'https://www.google.com/search?tbm=shop&q=']]) p.body.append(openButton(n, u + e));
