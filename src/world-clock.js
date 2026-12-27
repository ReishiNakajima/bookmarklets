// @name 世界の時刻
// @category 数字と時間
// @desc 主な都市の今の時刻を並べる
const p = panel('worldclock', '世界の時刻', 260);
if (!p) return;
const cities = [['東京', 'Asia/Tokyo'], ['上海', 'Asia/Shanghai'], ['シンガポール', 'Asia/Singapore'], ['デリー', 'Asia/Kolkata'], ['ロンドン', 'Europe/London'], ['パリ', 'Europe/Paris'], ['ニューヨーク', 'America/New_York'], ['サンフランシスコ', 'America/Los_Angeles']];
const draw = () => p.body.replaceChildren(...cities.map(([name, zone]) => {
  const row = el('div', 'display:flex;justify-content:space-between');
  row.append(el('span', '', name), el('b', '', new Intl.DateTimeFormat('ja-JP', { timeZone: zone, weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date())));
  return row;
}));
draw();
const id = setInterval(draw, 5000);
p.onStop(() => clearInterval(id));
