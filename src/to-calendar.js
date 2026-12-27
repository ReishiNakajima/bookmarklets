// @name Googleカレンダーへ
// @category 調べる
// @desc 選択文から日付と時刻を読み取って予定の作成画面を開く（保存は自分で押す）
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
