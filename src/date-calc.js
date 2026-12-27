// @name 日付計算
// @category 数字と時間
// @desc 選んだ日付まであと何日（営業日で何日）か、「30日後」がいつかを出す
function calcDate(raw, now) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const WEEK = '日月火水木金土';
  const label = d => d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + WEEK[d.getDay()] + '）';
  const offset = raw.normalize('NFKC').match(/(\d{1,4})\s*(営業日|日|週間)(後|前)/);
  if (offset) {
    const sign = offset[3] === '後' ? 1 : -1;
    const d = new Date(today);
    if (offset[2] === '営業日') {
      for (let left = +offset[1]; left > 0;) {
        d.setDate(d.getDate() + sign);
        if (d.getDay() % 6) left--;
      }
    } else d.setDate(d.getDate() + sign * offset[1] * (offset[2] === '週間' ? 7 : 1));
    return [offset[0] + ' は ' + label(d)];
  }
  const w = parseWhen(raw, now);
  if (!w) return null;
  const d = new Date(w.start.getFullYear(), w.start.getMonth(), w.start.getDate());
  const days = Math.round((d - today) / 86400000);
  // 営業日は土日だけを除く（祝日は数える）
  let work = 0;
  const step = days < 0 ? -1 : 1;
  for (const c = new Date(today); c.getTime() !== d.getTime();) {
    c.setDate(c.getDate() + step);
    if (c.getDay() % 6) work++;
  }
  return [label(d), days === 0 ? '今日です' : (days > 0 ? 'あと ' : '') + Math.abs(days) + ' 日' + (days < 0 ? '前' : ''), '営業日（土日を除く）で ' + work + ' 日'];
}

// ---- 実行
const s = session('date');
if (!s) return;
const input = getSelection().toString().trim() || (prompt('日付（例：1/15、2027年3月31日）や「30日後」「5営業日後」') || '').trim();
const result = input && calcDate(input, new Date());
if (!result) {
  s.stop();
  if (input) toast('日付が読み取れませんでした');
  return;
}
const panel = el('div', 'position:fixed;right:16px;top:16px;width:300px;max-height:80vh;overflow:auto;box-sizing:border-box;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:10px 12px;font:14px/1.7 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
for (const line of result) panel.append(el('div', '', line));
panel.append(button('コピー', async () => {
  await copy(result.join('\n'));
  toast('コピーしました');
}), button('閉じる', s.stop));
s.root.append(panel);
