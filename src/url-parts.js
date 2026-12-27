// @name URLを分解
// @category 開発・変換
// @desc クエリを1つずつ表示し、書き換えて開ける
const p = panel('urlparts', 'URLを分解', 480);
if (!p) return;
const u = new URL(location.href);
const info = el('div', 'font:12px monospace;word-break:break-all', u.origin + u.pathname + (u.hash ? '　' + u.hash : ''));
const list = area('名前=値 を1行ずつ', [...u.searchParams].map(([k, v]) => k + '=' + v).join('\n'), 140);
const build = () => {
  const q = new URLSearchParams();
  for (const line of list.value.split('\n')) {
    const i = line.indexOf('=');
    if (line.trim()) q.append(i < 0 ? line : line.slice(0, i), i < 0 ? '' : line.slice(i + 1));
  }
  const s = q.toString();
  return u.origin + u.pathname + (s ? '?' + s : '') + u.hash;
};
p.body.append(info, list, button('この内容で開く', () => { location.href = build(); }), copyButton('URLをコピー', build));
