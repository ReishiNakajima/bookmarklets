// @name 保存データの中身
// @category セキュリティ
// @desc このサイトがブラウザに残している項目名と大きさを見る
const p = panel('storage', 'このサイトの保存データ', 380);
if (!p) return;
const section = (title, rows) => p.body.append(el('b', 'display:block;margin-top:6px', title + '（' + rows.length + '）'), ...rows.map(([k, n]) => el('div', 'font:12px monospace;word-break:break-all', k + '　' + n + '字')));
try {
  section('Cookie（ページから見える分）', document.cookie.split('; ').filter(Boolean).map(c => [c.split('=')[0], c.length]));
  section('localStorage', Object.entries(localStorage).map(([k, v]) => [k, v.length]));
  section('sessionStorage', Object.entries(sessionStorage).map(([k, v]) => [k, v.length]));
} catch (e) {
  p.body.append(el('div', '', 'このページでは読めません'));
}
