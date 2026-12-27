// @name おみくじ
// @category 演出
// @desc 今日の運勢を引く（同じ日は同じ結果）
const d = new Date();
let h = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
const rand = () => (h = (h * 48271) % 2147483647) / 2147483647;
rand();
rand();
const pick = a => a[Math.floor(rand() * a.length)];
const p = panel('omikuji', '今日のおみくじ', 260);
if (!p) return;
p.body.append(el('div', 'font:bold 48px serif;text-align:center;color:#c62828', pick(['大吉', '中吉', '小吉', '吉', '吉', '末吉', '凶'])), el('div', '', '仕事：' + pick(['早めに出すと吉', '確認をもう一度', '相談するとはかどる', '新しい案が通る', '後回しにしたものを片付ける日'])), el('div', '', '待ち人：' + pick(['来る', '遅れて来る', '返信を待て', '思わぬ人から連絡'])), el('div', '', '幸運の食べ物：' + pick(['おにぎり', 'うどん', 'チョコレート', 'みかん', 'カレー', '味噌汁'])), el('div', '', '幸運の色：' + pick(['赤', '青', '緑', '黄', '白', '紫'])));
