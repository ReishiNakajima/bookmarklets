// @name Googleカレンダーへ
// @category 調べる
// @desc 選択文から日付と時刻を読み取って予定の作成画面を開く（保存は自分で押す）
function parseWhen(raw, now) {
  // 全角の数字・記号を半角にそろえる
  const s = raw.normalize('NFKC');
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const valid = (y, m, d) => {
    const t = new Date(y, m - 1, d);
    return t.getMonth() === m - 1 && t.getDate() === d ? t : null;
  };
  const found = [];
  const scan = (re, make) => {
    for (const m of s.matchAll(re)) {
      const date = make(m);
      if (date) found.push({ date, at: m.index, end: m.index + m[0].length });
    }
  };
  const noYear = (m, d) => {
    const t = valid(today.getFullYear(), m, d);
    return t && t >= today ? t : valid(today.getFullYear() + 1, m, d);
  };
  scan(/令和\s*(\d{1,2}|元)\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/g, m => valid(2018 + (m[1] === '元' ? 1 : +m[1]), +m[2], +m[3]));
  scan(/(?<!\d)(20\d\d)\s*[年/.-]\s*(\d{1,2})\s*[月/.-]\s*(\d{1,2})(?!\d)日?/g, m => valid(+m[1], +m[2], +m[3]));
  scan(/(?<!\d)(\d{1,2})\s*月\s*(\d{1,2})\s*日/g, m => noYear(+m[1], +m[2]));
  scan(/(?<![\d/.])(\d{1,2})\/(\d{1,2})(?![\d/])/g, m => noYear(+m[1], +m[2]));
  scan(/明後日|明日/g, m => new Date(today.getFullYear(), today.getMonth(), today.getDate() + (m[0] === '明日' ? 1 : 2)));
  // 一番前にあるもの。同じ位置なら長く読めたもの（年まで書かれた方）
  found.sort((a, b) => a.at - b.at || b.end - a.end);
  const day = found[0];
  if (!day) return null;

  const T = '(午前|午後)?\\s*(?<!\\d)(\\d{1,2})(?::(\\d{2})|\\s*時(?!間)(?:\\s*(\\d{1,2})\\s*分|(半))?)';
  const re = new RegExp(T + '(?:\\s*(?:[〜~\\-–—―‐−]|から)\\s*' + T + ')?');
  const m = s.slice(day.end).match(re) || s.match(re);
  const minutes = (ap, h, mm1, mm2, half) => {
    let hour = +h;
    const min = half ? 30 : +(mm1 || mm2 || 0);
    if (ap === '午後' && hour < 12) hour += 12;
    return hour <= 29 && min < 60 ? hour * 60 + min : null;
  };
  const start = m ? minutes(m[1], m[2], m[3], m[4], m[5]) : null;
  if (start === null) return { allDay: true, start: day.date };
  let end = m[7] ? minutes(m[6], m[7], m[8], m[9], m[10]) : null;
  // 「午後2時から4時」のように後ろの午後が省かれた形
  if (end !== null && end <= start && !m[6] && end + 720 > start && end < 720) end += 720;
  if (end === null) end = start + 60;
  if (end <= start) end += 1440;
  const at = min => new Date(day.date.getFullYear(), day.date.getMonth(), day.date.getDate(), 0, min);
  return { allDay: false, start: at(start), end: at(end) };
}

function calendarDates(w) {
  const p = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate());
  if (w.allDay) return ymd(w.start) + '/' + ymd(new Date(w.start.getFullYear(), w.start.getMonth(), w.start.getDate() + 1));
  const ymdt = d => ymd(d) + 'T' + p(d.getHours()) + p(d.getMinutes()) + '00';
  return ymdt(w.start) + '/' + ymdt(w.end);
}

// ---- 実行
const sel = getSelection().toString().trim();
const when = sel ? parseWhen(sel, new Date()) : null;
const q = new URLSearchParams({ action: 'TEMPLATE', text: document.title, ctz: 'Asia/Tokyo' });
q.set('details', (sel ? [...sel].slice(0, 800).join('') + '\n\n' : '') + location.href);
if (when) q.set('dates', calendarDates(when));
else toast('日付が読み取れなかったので、日時は空のままです');
window.open('https://calendar.google.com/calendar/render?' + q, '_blank', 'noopener');
