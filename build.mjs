// src/*.js を1行のブックマークレットに変換し、install.html と list.json も作り直す。
//   node build.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('.', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8').replace(/\r\n/g, '\n');
const write = (p, s) => writeFileSync(new URL(p, root), s);

// 共通部品は「// @fn 名前」で区切ってあり、ソースで呼んでいるものだけを差し込む
const shared = read('src/_shared.js').split(/^\/\/ @fn /m).slice(1).map(block => {
  const nl = block.indexOf('\n');
  return { name: block.slice(0, nl).trim(), code: block.slice(nl + 1) };
});

// 行頭の空白とコメントだけの行を落とす（ソースでは複数行の文字列を使わない）
const shrink = code => code.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).join('\n');

// タブの並び順。ソースの // @category はこのどれかにする
const CATEGORIES = ['コピー', '送る', '読みやすく', '読み解く', 'あとで読む', '調べる', '旅行・おでかけ', '買い物', '勉強・語学', '画面の片付け', '画像・動画', '仕事・時短', '仕事・日程', '仕事・表と入力', '文章の仕事', '数字と時間', 'セキュリティ', 'ページ点検', '開発・変換', '開発・調査', '息抜き', 'ゲーム', '演出', 'ネコ', '私用'];

// @name / @desc を持たない手書きのもの（変換せず、一覧に載せるだけ）
const handmade = [{
  file: 'copy-html-link.bookmarklet.js',
  name: 'HTMLリンクをコピー',
  category: 'コピー',
  desc: '表示中のページを「タイトル付き HTML リンク」としてクリップボードにコピー（貼り付け先が対応していればリンク、無理なら HTML ソース）',
}];

// 使っている共通部品を差し込んで、1行のブックマークレットにする
const compile = src => {
  const calls = (code, name) => new RegExp('(?<!function )\\b' + name + '\\(').test(code);
  let used = [];
  for (let text = src, more = true; more;) {
    // ソースが同じ名前を自分で定義していれば、共通部品は入れない
    const own = name => new RegExp('\\b(const|let|var|function) ' + name + '\\b').test(src);
    const add = shared.filter(s => !used.includes(s) && !own(s.name) && calls(text, s.name));
    used = [...used, ...add];
    text += add.map(s => s.code).join('\n');
    more = add.length > 0;
  }
  const code = 'void (async()=>{\n' + shrink(used.map(s => s.code).join('\n') + '\n' + src) + '\n})();';
  const url = 'javascript:' + encodeURIComponent(code);
  return url;
};

const built = readdirSync(fileURLToPath(new URL('src/', root)))
  .filter(f => f.endsWith('.js') && !f.startsWith('_'))
  .sort()
  .map(f => {
    const src = read('src/' + f);
    const meta = key => {
      const m = src.match(new RegExp('^// @' + key + ' (.+)$', 'm'));
      if (!m) throw new Error(`${f}: // @${key} がありません`);
      return m[1].trim();
    };
    const url = compile(src);
    const category = meta('category');
    if (!CATEGORIES.includes(category)) throw new Error(`${f}: 分類「${category}」は CATEGORIES にありません`);
    const file = f.replace(/\.js$/, '.bookmarklet.js');
    write(file, url + '\n');
    return { file, name: meta('name'), category, desc: meta('desc'), url, encoded: true };
  });

const all = [...handmade.map(h => ({ ...h, url: read(h.file).trim() })), ...built];
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

write('install.html', `<!doctype html>
<html lang="ja">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ブックマークレット登録</title>
<style>
  body { font: 15px/1.7 system-ui, sans-serif; max-width: 640px; margin: 32px auto; padding: 0 16px; }
  li { margin: 14px 0; }
  a { display: inline-block; padding: 4px 14px; border: 1px solid #888; border-radius: 6px; text-decoration: none; }
  p.d { margin: 2px 0 0; color: #666; }
  nav { display: flex; flex-wrap: wrap; gap: 4px; border-bottom: 1px solid #888; }
  nav button { font: inherit; padding: 4px 12px; cursor: pointer; border: 1px solid #888; border-bottom: 0; border-radius: 6px 6px 0 0; background: #eee; color: #000; }
  nav button[aria-selected=true] { background: #1a66d6; border-color: #1a66d6; color: #fff; }
</style>
<h1>ブックマークレット登録</h1>
<p>ボタンをブックマークバーへドラッグすると登録できます（バーは Ctrl+Shift+B で表示）。</p>
<nav role="tablist">${CATEGORIES.map(c => `<button type="button" role="tab">${esc(c)}</button>`).join('')}</nav>
${CATEGORIES.map(c => `<ul>
${all.filter(b => b.category === c).map(b => `<li><a href="${esc(b.url)}">${esc(b.name)}</a><p class="d">${esc(b.desc)}</p></li>`).join('\n')}
</ul>`).join('\n')}
<script>
  const tabs = [...document.querySelectorAll('nav button')];
  const lists = [...document.querySelectorAll('ul')];
  const select = n => {
    tabs.forEach((t, i) => t.setAttribute('aria-selected', i === n));
    lists.forEach((l, i) => { l.hidden = i !== n; });
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => { history.replaceState(null, '', '#' + i); select(i); }));
  select(Number(location.hash.slice(1)) in tabs ? Number(location.hash.slice(1)) : 0);
  for (const a of document.querySelectorAll('a')) {
    a.addEventListener('click', e => { e.preventDefault(); alert('ブックマークバーへドラッグしてください'); });
  }
</script>
</html>
`);

// 公開ページ（index.html）が読む一覧。encoded は URL エンコード済みの印
write('list.json', JSON.stringify(all.map(b => ({ file: b.file, name: b.name, category: b.category, description: b.desc, encoded: b.encoded })), null, 2) + '\n');

for (const b of all) console.log(`${b.file}\t${b.url.length} 文字\t${b.name}`);

// private/ は公開しない（.gitignore）。route.json があれば、自分の経路の「通勤で言うと」を作る
if (existsSync(new URL('private/route.json', root))) {
  const route = JSON.stringify(JSON.parse(read('private/route.json')));
  const url = compile(read('src/commute-read.js').replace(/^const ROUTE = .*$/m, () => 'const ROUTE = ' + route + ';'));
  write('private/commute-read.bookmarklet.js', url + '\n');
  write('private/install.html', `<!doctype html>
<html lang="ja">
<meta charset="utf-8">
<title>自分用（非公開）</title>
<p>ボタンをブックマークバーへドラッグしてください。</p>
<p><a href="${esc(url)}">通勤で言うと（自分の経路）</a></p>
</html>
`);
  console.log('private/install.html を作りました');
}
