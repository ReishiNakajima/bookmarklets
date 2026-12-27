// @name ダミー文章と試験データ
// @category 開発・変換
// @desc 指定の長さの文章や、架空の名簿（CSV）を作る
const p = panel('dummy', 'ダミー文章と試験データ', 420);
if (!p) return;
const out = area('', '', 150);
const base = 'これは表示を確かめるための仮の文章です。文字の大きさや行間、折り返しの位置を確認できます。';
const text = n => { out.value = base.repeat(Math.ceil(n / base.length)).slice(0, n); };
p.body.append(button('100字', () => text(100)), button('400字', () => text(400)), button('2000字', () => text(2000)), button('長い英単語', () => { out.value = 'Loremipsumdolorsitamet'.repeat(8); }), button('名簿20件', () => {
  out.value = ['id,name,email,score'].concat(Array.from({ length: 20 }, (_, i) => [i + 1, '試験 太郎' + (i + 1), 'user' + (i + 1) + '@example.com', Math.floor(Math.random() * 101)].join(','))).join('\n');
}), out, copyButton('コピー', () => out.value));
text(100);
