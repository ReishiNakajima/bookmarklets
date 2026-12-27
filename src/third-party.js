// @name 通信先の見える化
// @category セキュリティ
// @desc このページが読み込んだ外部の会社（ドメイン）と、保存データやフォームの送り先を一覧にする
// 会社の単位に近いドメイン（例：a.b.example.co.jp → example.co.jp）
function baseDomain(host) {
  if (/^[\d.]+$|:/.test(host)) return host;
  const p = host.split('.');
  const n = /^(co|ne|or|ac|go|ad|ed|gr|lg|com|net|org|gov|edu)\.[a-z]{2}$/.test(p.slice(-2).join('.')) ? 3 : 2;
  return p.slice(-n).join('.');
}

// ---- 実行
const s = session('thirdparty');
if (!s) return;
const KNOWN = {
  'google-analytics.com': 'アクセス解析', 'googletagmanager.com': 'タグ管理', 'doubleclick.net': '広告', 'googlesyndication.com': '広告', 'googleadservices.com': '広告', 'adtrafficquality.google': '広告',
  'amazon-adsystem.com': '広告', 'criteo.com': '広告', 'criteo.net': '広告', 'taboola.com': '広告', 'outbrain.com': '広告', 'microad.jp': '広告', 'i-mobile.co.jp': '広告',
  'facebook.net': 'SNS・広告', 'facebook.com': 'SNS', 'twitter.com': 'SNS', 'x.com': 'SNS', 'line-scdn.net': 'SNS・広告',
  'clarity.ms': '操作の記録', 'hotjar.com': '操作の記録', 'fullstory.com': '操作の記録', 'contentsquare.net': '操作の記録',
  'adobedtm.com': 'タグ管理', 'demdex.net': '利用者の追跡', 'treasuredata.com': 'データ収集', 'newrelic.com': '性能の監視', 'nr-data.net': '性能の監視', 'sentry.io': 'エラーの記録',
  'gstatic.com': '部品の配信', 'googleapis.com': '部品の配信', 'jsdelivr.net': '部品の配信', 'cloudflare.com': '部品の配信', 'cloudfront.net': '部品の配信', 'yimg.jp': '部品の配信', 'akamaihd.net': '部品の配信',
  'google.com': 'Google の各種機能', 'youtube.com': '動画の埋め込み', 'recaptcha.net': 'ロボット判定',
};
const self = baseDomain(location.hostname);
const found = new Map();
let insecure = 0;
const add = (url, kind) => {
  let u;
  try {
    u = new URL(url, location.href);
  } catch (e) {
    return;
  }
  if (!/^(https?|wss?):$/.test(u.protocol)) return;
  if (/^(http|ws):$/.test(u.protocol)) insecure++;
  const d = baseDomain(u.hostname);
  if (d === self) return;
  if (!found.has(d)) found.set(d, new Set());
  found.get(d).add(kind);
};
// 読み込みの記録と、いま画面にある部品の両方から拾う
for (const r of performance.getEntriesByType('resource')) add(r.name, { script: 'プログラム', img: '画像', iframe: '埋め込み', xmlhttprequest: '通信', fetch: '通信', beacon: '送信' }[r.initiatorType] || 'その他');
for (const e of document.querySelectorAll('script[src]')) add(e.src, 'プログラム');
for (const e of document.querySelectorAll('iframe[src]')) add(e.src, '埋め込み');
for (const e of document.querySelectorAll('img[src]')) add(e.src, '画像');
const forms = [...document.forms].map(f => {
  try {
    return baseDomain(new URL(f.getAttribute('action') || '', location.href).hostname);
  } catch (e) {
    return '';
  }
}).filter(d => d && d !== self);
let storage = '読めません';
try {
  storage = localStorage.length + ' 件';
} catch (e) {}
const cookies = document.cookie ? document.cookie.split(';').length : 0;

const panel = el('div', 'position:fixed;right:16px;top:16px;width:380px;max-height:85vh;overflow:auto;box-sizing:border-box;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:12px 14px;font:13px/1.7 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
panel.append(
  el('div', 'font-size:18px;font-weight:bold;word-break:break-all', location.hostname || '（ホストなし）'),
  el('div', 'color:' + (location.protocol === 'https:' ? '#2e7d32' : '#c62828'), location.protocol === 'https:' ? '通信は暗号化されています（https）' : '⚠ 暗号化されていないページです。入力しないでください'),
);
const warn = t => panel.append(el('div', 'color:#c62828', '⚠ ' + t));
if (/(^|\.)xn--/.test(location.hostname)) warn('ドメインに特殊な文字が使われています。本物に似せた偽サイトでないか確認してください');
if (insecure && location.protocol === 'https:') warn('暗号化されていない読み込みが ' + insecure + ' 件あります');
if (forms.length) warn('入力フォームの送り先が別のドメインです：' + [...new Set(forms)].join('、'));
panel.append(el('div', 'margin-top:8px;font-weight:bold', '外部のドメイン ' + found.size + ' 件'));
// 広告や追跡にあたるものを上に並べる
const rank = d => (/広告|追跡|操作の記録|データ収集/.test(KNOWN[d] || '') ? 0 : KNOWN[d] ? 2 : 1);
const list = [...found.keys()].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
for (const d of list) {
  const row = el('div', 'border-top:1px solid #eee;padding:3px 0;word-break:break-all');
  row.append(el('b', rank(d) === 0 ? 'color:#c62828' : '', d), el('span', 'color:#666', '　' + (KNOWN[d] || '用途不明') + '（' + [...found.get(d)].join('・') + '）'));
  panel.append(row);
}
panel.append(
  el('div', 'margin-top:8px', 'このサイトの保存データ：localStorage ' + storage + ' ／ Cookie ' + cookies + ' 件（読めるものだけ）'),
  el('div', 'font-size:12px;color:#666', '分かるのはページ側から見える範囲です。埋め込み枠の中の通信や、サーバー同士の受け渡し、記録からあふれた分は出ません。拡張機能の読み込みが混じることもあります。'),
  button('コピー', async () => {
    await copy([location.hostname, ...list.map(d => d + '\t' + (KNOWN[d] || '用途不明'))].join('\n'));
    toast('一覧をコピーしました');
  }),
  button('閉じる', s.stop),
);
s.root.append(panel);
