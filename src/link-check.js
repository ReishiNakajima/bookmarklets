// @name リンクの正体チェック
// @category セキュリティ
// @desc 表示と行き先が違うリンクや、短縮URLなどに赤い印を付ける（もう一度押すと消える）
const SHORT = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'buff.ly', 'lnkd.in', 'x.gd', 'amzn.to', 'amzn.asia', 'ur0.cc', 'cutt.ly', 'rebrand.ly'];
function inspect(href, text) {
  let u;
  try {
    u = new URL(href);
  } catch (e) {
    return [];
  }
  if (!/^https?:$/.test(u.protocol)) return [];
  const reasons = [];
  const real = baseDomain(u.hostname);
  // 表示の文字が URL の形なら、そのドメインと行き先を比べる
  const shown = text.normalize('NFKC').trim().match(/^(?:https?:\/\/)?((?:[a-z0-9-]+\.)+[a-z]{2,})(?:[\/?#:]|$)/i);
  // ファイル名（report.html など）はドメインと見なさない
  if (shown && !/\.(html?|php|aspx?|pdf|jpe?g|png|gif|zip|docx?|xlsx?|pptx?|csv|txt|js|json|md|exe|apk)$/i.test(shown[1]) && baseDomain(shown[1].toLowerCase()) !== real) reasons.push('表示は ' + shown[1] + ' だが、行き先は ' + real);
  if (u.username) reasons.push('URL に「@」があり、手前は本当の行き先ではない');
  if (/(^|\.)xn--/.test(u.hostname)) reasons.push('特殊な文字のドメイン（本物に似せた偽物の可能性）');
  if (/^\d+(\.\d+){3}$|^\[/.test(u.hostname)) reasons.push('ドメインではなく数字の住所（IP アドレス）');
  if (SHORT.includes(real)) reasons.push('短縮 URL で、本当の行き先が分からない');
  return reasons;
}

// ---- 実行
const s = session('linkcheck');
if (!s) return;
const bad = [];
let outside = 0;
const self = baseDomain(location.hostname);
for (const a of document.querySelectorAll('a[href]')) {
  if (/^https?:/.test(a.href) && baseDomain(new URL(a.href).hostname) !== self) outside++;
  const reasons = inspect(a.href, a.textContent);
  if (!reasons.length) continue;
  const title = a.getAttribute('title');
  a.title = '⚠ ' + reasons.join('／') + '\n' + a.href;
  const undo = restyle(a, { outline: '3px solid #d32f2f', 'outline-offset': '1px', background: '#ffebee', color: '#b71c1c' });
  bad.push({ a, reasons });
  s.onStop(() => {
    undo();
    if (title === null) a.removeAttribute('title');
    else a.setAttribute('title', title);
  });
}
const panel = el('div', 'position:fixed;right:16px;top:16px;width:360px;max-height:80vh;overflow:auto;box-sizing:border-box;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:12px 14px;font:13px/1.7 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
panel.append(el('div', 'font-weight:bold', bad.length ? '⚠ 気になるリンク ' + bad.length + ' 件' : '気になるリンクは見つかりませんでした'), el('div', 'color:#666', '外部へのリンク：' + outside + ' 件'));
for (const { a, reasons } of bad.slice(0, 50)) {
  const row = el('div', 'border-top:1px solid #eee;padding:4px 0;cursor:pointer;word-break:break-all');
  row.append(el('b', '', a.textContent.trim().slice(0, 40) || '（画像など）'), el('div', 'color:#c62828', reasons.join('／')));
  row.addEventListener('click', () => a.scrollIntoView({ block: 'center' }));
  panel.append(row);
}
panel.append(el('div', 'font-size:12px;color:#666', '印がなくても安全とは限りません。'), button('閉じる', s.stop));
s.root.append(panel);
