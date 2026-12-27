// @name よく出る言葉
// @category 読み解く
// @desc 本文に多いカタカナ語・漢字語・英単語を数える
const words = mainNode().innerText.match(/[ァ-ヴー]{3,}|[一-龠々]{2,}|[A-Za-z][A-Za-z0-9-]{3,}/g) || [];
const count = new Map();
for (const w of words) count.set(w, (count.get(w) || 0) + 1);
const top = [...count].filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 30);
if (!top.length) return toast('繰り返し出る言葉がありません');
const p = panel('wordfreq', 'よく出る言葉', 260);
if (!p) return;
const max = top[0][1];
for (const [w, n] of top) p.body.append(el('div', 'padding:0 4px;background:linear-gradient(90deg,#cfe0ff ' + n / max * 100 + '%,transparent 0)', w + '　' + n));
