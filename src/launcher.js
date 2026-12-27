// @name なんでも起動
// @category 仕事・時短
// @desc 1つの入力欄から、検索・地図・メール検索・予定作成・新規ドキュメントなどを呼ぶ
const s = session('launcher');
if (!s) return;
const e = encodeURIComponent;
const cmds = [
  ['g', 'Google検索', q => 'https://www.google.com/search?q=' + e(q)],
  ['m', '地図', q => 'https://www.google.com/maps/search/' + e(q)],
  ['gm', 'Gmailを検索', q => 'https://mail.google.com/mail/u/0/#search/' + e(q)],
  ['gd', 'ドライブを検索', q => 'https://drive.google.com/drive/search?q=' + e(q)],
  ['y', 'YouTube', q => 'https://www.youtube.com/results?search_query=' + e(q)],
  ['w', 'Wikipedia', q => 'https://ja.wikipedia.org/w/index.php?search=' + e(q)],
  ['n', 'ニュース', q => 'https://news.google.com/search?hl=ja&gl=JP&ceid=JP:ja&q=' + e(q)],
  ['tr', '翻訳', q => 'https://translate.google.com/?sl=auto&tl=' + (/[ぁ-んァ-ヶ一-龠]/.test(q) ? 'en' : 'ja') + '&text=' + e(q)],
  ['dic', '辞書', q => 'https://www.weblio.jp/content/' + e(q)],
  ['site', 'このサイト内', q => 'https://www.google.com/search?q=' + e('site:' + location.hostname + ' ' + q)],
  ['cal', '予定を作る（例 cal 1/5 14時 打合せ）', q => {
    const w = parseWhen(q, new Date());
    const f = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const t = d => f(d) + 'T' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + '00';
    const dates = !w ? '' : w.allDay ? f(w.start) + '/' + f(new Date(w.start.getTime() + 86400000)) : t(w.start) + '/' + t(w.end);
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + e(q) + (dates ? '&dates=' + dates : '');
  }],
  ['todo', 'ToDoに追加', q => 'https://reishinakajima.github.io/bookmarklets/work.html#add=' + e(q)],
  ['doc', '新しいドキュメント', () => 'https://docs.new'],
  ['sheet', '新しいスプレッドシート', () => 'https://sheets.new'],
  ['slide', '新しいスライド', () => 'https://slides.new'],
  ['meet', '新しい会議', () => 'https://meet.new'],
  ['ev', '新しい予定', () => 'https://cal.new'],
];
const box = el('div', 'position:fixed;left:50%;top:12%;transform:translateX(-50%);width:520px;max-width:92vw;background:#fff;color:#000;border:1px solid #888;border-radius:12px;padding:12px;box-shadow:0 10px 40px rgba(0,0,0,.4);font:14px/1.6 sans-serif');
const input = field('例：m 東京駅 ／ gm 請求書 ／ cal 明日15時 面談 ／ doc', '');
input.style.fontSize = '18px';
const list = el('div', 'margin-top:6px;max-height:50vh;overflow:auto');
const parse = () => {
  const t = input.value.trim();
  const m = t.match(/^(\S+)\s*(.*)$/);
  const cmd = m && cmds.find(c => c[0] === m[1].toLowerCase());
  if (cmd) return { name: cmd[1], url: cmd[2](m[2]) };
  if (/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(t)) return { name: '開く', url: /^https?:/.test(t) ? t : 'https://' + t };
  return { name: 'Google検索', url: cmds[0][2](t) };
};
const draw = () => {
  const head = input.value.trim().split(/\s+/)[0].toLowerCase();
  list.replaceChildren(...cmds.filter(c => !head || c[0].startsWith(head)).map(c => el('div', 'display:flex;gap:10px', c[0] + '　…　' + c[1])));
  if (input.value.trim()) list.prepend(el('div', 'font-weight:bold;color:#1a66d6', 'Enter：' + parse().name));
};
input.addEventListener('input', draw);
input.addEventListener('keydown', ev => {
  ev.stopPropagation();
  if (ev.key !== 'Enter' || ev.isComposing || !input.value.trim()) return;
  const { url } = parse();
  s.stop();
  window.open(url, '_blank', 'noopener');
});
box.append(input, list);
s.root.append(box);
draw();
input.value = getSelection().toString().trim().slice(0, 200);
draw();
input.focus();
