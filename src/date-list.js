// @name 日付の抜き出し
// @category 読み解く
// @desc 本文の日付がある文を一覧にする
const lines = sentences(mainNode().innerText).filter(x => /\d{4}年|\d{1,2}月\d{1,2}日|令和\d|(?<![\d/])\d{1,2}\/\d{1,2}(?![\d/])|締切|締め切り|期限|まで(に|です)/.test(x));
if (!lines.length) return toast('日付らしい文は見つかりません');
const p = panel('datelist', '日付のある文（' + lines.length + '）', 420);
if (!p) return;
for (const x of lines) p.body.append(el('div', 'border-bottom:1px solid #ddd;padding:3px 0', x));
p.foot.append(copyButton('コピー', () => lines.join('\n')));
