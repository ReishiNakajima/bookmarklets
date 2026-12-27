// @name 営業日カレンダー
// @category 仕事・日程
// @desc 祝日・年末年始を除いた今月と来月の営業日数と残り
const p = panel('bizcal', '営業日', 340);
if (!p) return;
const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
for (let k = 0; k < 3; k++) {
  const first = new Date(today.getFullYear(), today.getMonth() + k, 1);
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  let all = 0;
  let left = 0;
  let last = null;
  const off = [];
  for (let d = 1; d <= days; d++) {
    const day = new Date(first.getFullYear(), first.getMonth(), d);
    const name = holidays(day.getFullYear()).get(day.getMonth() + 1 + '/' + d);
    if (name) off.push(dayLabel(day) + ' ' + name);
    if (isOff(day)) continue;
    all++;
    last = day;
    if (day >= today) left++;
  }
  p.body.append(el('div', 'font-weight:bold;margin-top:6px', first.getMonth() + 1 + '月：営業日 ' + all + ' 日' + (k ? '' : '（今日を含め残り ' + left + ' 日）')), el('div', '', '最終営業日 ' + dayLabel(last)), el('div', 'font-size:12px;color:#c62828', off.join('、') || '祝日なし'));
}
