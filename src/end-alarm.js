// @name 時刻アラーム
// @category 仕事・時短
// @desc 「15:00に会議を終える」などの時刻に大きく知らせる（このタブを開いている間）
const s = session('alarm');
if (!s) return;
const raw = (prompt('何時に知らせますか（例 15:00、または分数 30）', '') || '').normalize('NFKC').trim();
const at = new Date();
const m = raw.match(/^(\d{1,2}):(\d{2})$/);
if (m) at.setHours(+m[1], +m[2], 0, 0);
else if (/^\d+$/.test(raw)) at.setMinutes(at.getMinutes() + +raw);
else return s.stop();
if (at <= new Date()) at.setDate(at.getDate() + 1);
const chip = el('div', 'position:fixed;right:12px;bottom:12px;background:#000;color:#fff;border-radius:8px;padding:4px 12px;font:14px monospace;cursor:pointer');
chip.title = 'クリックで取り消し';
chip.addEventListener('click', s.stop);
chip.textContent = '⏰ ' + at.getHours() + ':' + String(at.getMinutes()).padStart(2, '0') + ' に知らせます';
s.root.append(chip);
const title = document.title;
const id = setInterval(() => {
  const left = Math.ceil((at - Date.now()) / 1000);
  if (left > 0) {
    chip.textContent = '⏰ ' + at.getHours() + ':' + String(at.getMinutes()).padStart(2, '0') + ' まで ' + Math.ceil(left / 60) + ' 分';
    return;
  }
  clearInterval(id);
  document.title = '⏰ 時間です ' + title;
  const back = el('div', 'position:fixed;inset:0;background:rgba(198,40,40,.92);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:bold 48px sans-serif', '⏰ 時間です');
  back.append(button('閉じる', s.stop));
  s.root.append(back);
}, 500);
s.onStop(() => {
  clearInterval(id);
  document.title = title;
});
