// @name 未来の自分へ
// @category あとで読む
// @desc 何日後かに読み直す予定を、ページの URL 入りで Google カレンダーに作る（保存は自分で押す）
const input = prompt('何日後に読み直しますか', '7');
if (input === null) return;
const days = Number(input.normalize('NFKC').trim());
if (!Number.isInteger(days) || days < 0 || days > 3650) {
  toast('日数を数字で入れてください');
  return;
}
const d = new Date();
d.setDate(d.getDate() + days);
const ymd = x => x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0');
const end = new Date(d);
end.setDate(end.getDate() + 1);
const sel = [...getSelection().toString().trim()].slice(0, 500).join('');
const q = new URLSearchParams({ action: 'TEMPLATE', text: '読み直す：' + (document.title || location.hostname), dates: ymd(d) + '/' + ymd(end), details: (sel ? sel + '\n\n' : '') + location.href });
window.open('https://calendar.google.com/calendar/render?' + q, '_blank', 'noopener');
