// @name 退勤カウントダウン
// @category 数字と時間
// @desc 定時までの残り時間を隅に出す（もう一度押すと消える）
if (window.__bm_clockout) {
  window.__bm_clockout();
  return;
}
// 前に入れた時刻はサイトごとに覚える
let saved = null;
try {
  saved = localStorage.getItem('bm-clockout');
} catch (e) {}
const input = prompt('定時（例：17:30）', saved || '17:30');
if (input === null) return;
const m = input.normalize('NFKC').match(/^\s*(\d{1,2})\s*[:時]\s*(\d{1,2})?/);
if (!m || +m[1] > 29 || +(m[2] || 0) > 59) {
  toast('時刻が読み取れませんでした');
  return;
}
try {
  localStorage.setItem('bm-clockout', input);
} catch (e) {}
const s = session('clockout');
const now = new Date();
const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), +m[1], +(m[2] || 0));
const badge = el('div', 'position:fixed;right:16px;bottom:16px;background:rgba(0,0,0,.85);color:#fff;border-radius:8px;padding:6px 14px;font:bold 16px/1.6 sans-serif;cursor:pointer');
badge.title = 'クリックで閉じる';
badge.addEventListener('click', s.stop);
s.root.append(badge);
const tick = () => {
  const sec = Math.round((end - Date.now()) / 1000);
  const n = Math.abs(sec);
  const p = v => String(v).padStart(2, '0');
  const time = Math.floor(n / 3600) + ':' + p(Math.floor(n / 60) % 60) + ':' + p(n % 60);
  badge.textContent = sec > 0 ? '🏠 退勤まで ' + time : '🎉 定時を ' + time + ' 過ぎました';
};
const timer = setInterval(tick, 500);
s.onStop(() => clearInterval(timer));
tick();
