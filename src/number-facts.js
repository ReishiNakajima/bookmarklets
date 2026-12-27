// @name 数字のある文
// @category 読み解く
// @desc 金額・割合・件数などを含む文だけを抜き出す
const lines = sentences(mainNode().innerText).filter(x => /[0-9０-９][0-9０-９,.]*\s*(円|％|%|人|件|社|億|万|兆|倍|台|店|ドル)/.test(x));
if (!lines.length) return toast('数字のある文は見つかりません');
const p = panel('numfacts', '数字のある文（' + lines.length + '）', 420);
if (!p) return;
for (const x of lines) p.body.append(el('div', 'border-bottom:1px solid #ddd;padding:3px 0', x));
p.foot.append(copyButton('コピー', () => lines.join('\n')));
