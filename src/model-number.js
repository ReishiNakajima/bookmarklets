// @name 型番を探す
// @category 買い物
// @desc ページの型番・JANコードらしい文字を拾う（クリックでコピー）
const t = document.body.innerText;
const codes = [...new Set((t.match(/\b4[59]\d{11}\b|\b(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9]{2,}-[A-Z0-9-]{2,}\b|\b[A-Z]{2,4}\d{3,}[A-Z0-9]*\b/g) || []))].slice(0, 60);
if (!codes.length) return toast('型番らしい文字はありません');
const p = panel('model', '型番・JAN', 300);
if (!p) return;
for (const c of codes) p.body.append(copyButton(c, () => c));
