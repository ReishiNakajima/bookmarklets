// @name 英和辞典で引く
// @category 勉強・語学
// @desc 選んだ英単語を英辞郎・Cambridge・YouGlish で引く
const q = selected('英単語や表現').slice(0, 80);
if (!q) return;
const e = encodeURIComponent(q);
const p = panel('endict', q.slice(0, 30), 280);
if (!p) return;
p.body.append(openButton('英辞郎', 'https://eow.alc.co.jp/search?q=' + e), openButton('Cambridge', 'https://dictionary.cambridge.org/search/english/direct/?q=' + e), openButton('発音の実例', 'https://youglish.com/pronounce/' + e + '/english'), openButton('画像', 'https://www.google.com/search?tbm=isch&q=' + e), button('読み上げ', () => say(q, 0.8)));
