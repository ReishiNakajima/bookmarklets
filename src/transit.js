// @name 乗換を調べる
// @category 旅行・おでかけ
// @desc 出発と到着を入れて Yahoo!乗換案内を開く
const to = selected('到着駅');
if (!to) return;
const from = (prompt('出発駅', '東京') || '').trim();
if (from) window.open('https://transit.yahoo.co.jp/search/result?from=' + encodeURIComponent(from) + '&to=' + encodeURIComponent(to.slice(0, 40)), '_blank', 'noopener');
