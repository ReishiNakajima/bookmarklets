// @name 通勤で言うと
// @category あとで読む
// @desc 記事の長さを「どの駅まで読めるか」に直す（500字/分。所要時間は固定の目安）
const ROUTE = {"from":"東京","line":"山手線内回り（所要時間は固定の目安）","stations":[["有楽町",2],["新橋",4],["浜松町",6],["田町",8],["高輪ゲートウェイ",10],["品川",12],["大崎",15],["五反田",18],["目黒",20],["恵比寿",23],["渋谷",26],["原宿",29],["代々木",31],["新宿",33],["新大久保",35],["高田馬場",37],["目白",39],["池袋",42],["大塚",45],["巣鴨",47],["駒込",49],["田端",51],["西日暮里",53],["日暮里",54],["鶯谷",56],["上野",58],["御徒町",60],["秋葉原",62],["神田",63],["東京",65]]};
const s = session('commute');
if (!s) return;
const chars = [...(getSelection().toString().trim() || mainNode().innerText).replace(/\s/g, '')].length;
const min = chars / 500;
const total = ROUTE.stations[ROUTE.stations.length - 1][1];
let result;
if (min < ROUTE.stations[0][1]) result = '次の' + ROUTE.stations[0][0] + 'に着く前に読み終わります';
else if (min <= total) {
  const passed = ROUTE.stations.filter(x => x[1] <= min).pop();
  result = ROUTE.from + 'で読み始めると、' + passed[0] + 'を過ぎたあたりで読み終わります';
} else result = ROUTE.from + 'からの全区間を ' + (min / total).toFixed(1) + ' 回分です';
const panel = el('div', 'position:fixed;right:16px;top:16px;width:320px;box-sizing:border-box;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:12px 14px;font:14px/1.7 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
const track = el('div', 'height:8px;background:#ddd;border-radius:4px;margin:8px 0');
track.append(el('div', 'height:8px;border-radius:4px;background:#2e7d32;width:' + Math.min(100, min / total * 100) + '%'));
panel.append(
  el('div', 'font-weight:bold', result),
  track,
  el('div', 'font-size:12px;color:#666', chars.toLocaleString() + ' 字・約 ' + Math.max(1, Math.round(min)) + ' 分 ／ ' + ROUTE.line),
  button('閉じる', s.stop),
);
s.root.append(panel);
