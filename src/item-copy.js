// @name 商品メモをコピー
// @category 買い物
// @desc 商品名・値段・URL を表に貼れる1行でコピー
const h1 = document.querySelector('h1');
const name = (h1 ? h1.innerText : document.title).trim().replace(/\s+/g, ' ');
const price = getSelection().toString().trim() || (document.body.innerText.match(/[¥￥]\s?[\d,]+|[\d,]+\s?円/) || [''])[0];
const d = new Date();
await copy([d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate(), name, price, location.href].join('\t'));
toast('コピーしました：' + name.slice(0, 30) + ' ' + price);
