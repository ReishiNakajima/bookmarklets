// @name 差し込み文章
// @category 仕事・表と入力
// @desc ひな形の {見出し} に、表の行を1件ずつ差し込む
const p = panel('merge', '差し込み文章', 460);
if (!p) return;
const tpl = area('ひな形', '{会社}\n{氏名} 様\n\nお世話になっております。', 100);
const data = area('表を貼る（1行目は見出し：会社[Tab]氏名）', getSelection().toString(), 90);
const out = el('div');
const run = () => {
  const rows = data.value.split('\n').filter(x => x.trim()).map(x => x.split(data.value.includes('\t') ? '\t' : ','));
  if (rows.length < 2) {
    out.replaceChildren(el('div', 'font-size:12px', '見出しと1行以上のデータを入れてください'));
    return;
  }
  const texts = rows.slice(1).map(r => tpl.value.replace(/\{([^{}]+)\}/g, (m, k) => {
    const i = rows[0].findIndex(h => h.trim() === k.trim());
    return i < 0 ? m : (r[i] || '').trim();
  }));
  out.replaceChildren(el('div', '', texts.length + ' 件'), ...texts.slice(0, 50).map((t, i) => copyButton((i + 1) + '：' + (rows[i + 1][rows[0].length > 1 ? 1 : 0] || rows[i + 1][0]).trim().slice(0, 12), () => t)), copyButton('全部まとめて', () => texts.join('\n\n----------\n\n')));
};
tpl.addEventListener('input', run);
data.addEventListener('input', run);
run();
p.body.append(tpl, data, out);
