// @name ページの素性
// @category ページ点検
// @desc タイトル・説明・共有用画像・更新日・画面幅などを一覧に
const p = panel('pageinfo', 'ページの素性', 420);
if (!p) return;
const meta = n => {
  const m = document.querySelector('meta[name="' + n + '"],meta[property="' + n + '"]');
  return m ? m.content : '';
};
const canon = document.querySelector('link[rel=canonical]');
const rows = [['タイトル', document.title], ['説明', meta('description')], ['正規URL', canon ? canon.href : ''], ['共有タイトル', meta('og:title')], ['共有画像', meta('og:image')], ['公開日', meta('article:published_time')], ['更新日', meta('article:modified_time') || document.lastModified], ['言語', document.documentElement.lang], ['文字コード', document.characterSet], ['画面幅', innerWidth + ' × ' + innerHeight + '（倍率 ' + devicePixelRatio + '）'], ['要素の数', String(document.getElementsByTagName('*').length)]];
for (const [k, v] of rows) {
  const row = el('div', 'border-bottom:1px solid #ddd;word-break:break-all');
  row.append(el('b', '', k + '：'), el('span', v ? '' : 'color:#999', v || 'なし'));
  p.body.append(row);
}
p.foot.append(copyButton('コピー', () => rows.map(r => r.join('：')).join('\n')));
