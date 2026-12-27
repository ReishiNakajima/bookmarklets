// src/*.js を1行のブックマークレットに変換し、install.html と list.json も作り直す。
//   node build.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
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

// @name / @desc を持たない手書きのもの（変換せず、一覧に載せるだけ）
const handmade = [{
  file: 'copy-html-link.bookmarklet.js',
  name: 'HTMLリンクをコピー',
  desc: '表示中のページを「タイトル付き HTML リンク」としてクリップボードにコピー（貼り付け先が対応していればリンク、無理なら HTML ソース）',
}];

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
    const calls = (code, name) => new RegExp('(?<!function )\\b' + name + '\\(').test(code);
    let used = [];
    for (let text = src, more = true; more;) {
      const add = shared.filter(s => !used.includes(s) && calls(text, s.name));
      used = [...used, ...add];
      text += add.map(s => s.code).join('\n');
      more = add.length > 0;
    }
    const code = 'void (async()=>{\n' + shrink(used.map(s => s.code).join('\n') + '\n' + src) + '\n})();';
    const url = 'javascript:' + encodeURIComponent(code);
    const file = f.replace(/\.js$/, '.bookmarklet.js');
    write(file, url + '\n');
    return { file, name: meta('name'), desc: meta('desc'), url, encoded: true };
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
</style>
<h1>ブックマークレット登録</h1>
<p>ボタンをブックマークバーへドラッグすると登録できます（バーは Ctrl+Shift+B で表示）。</p>
<ul>
${all.map(b => `<li><a href="${esc(b.url)}">${esc(b.name)}</a><p class="d">${esc(b.desc)}</p></li>`).join('\n')}
</ul>
<script>
  for (const a of document.querySelectorAll('a')) {
    a.addEventListener('click', e => { e.preventDefault(); alert('ブックマークバーへドラッグしてください'); });
  }
</script>
</html>
`);

// 公開ページ（index.html）が読む一覧。encoded は URL エンコード済みの印
write('list.json', JSON.stringify(all.map(b => ({ file: b.file, name: b.name, description: b.desc, encoded: b.encoded })), null, 2) + '\n');

for (const b of all) console.log(`${b.file}\t${b.url.length} 文字\t${b.name}`);
