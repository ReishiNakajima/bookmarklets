// @name 行の整理
// @category 文章の仕事
// @desc 貼った行の重複削除・並べ替え・番号付け・空行削除
const p = panel('linetools', '行の整理', 380);
if (!p) return;
const area = el('textarea', 'width:100%;height:180px;box-sizing:border-box;border:1px solid #888;background:#fff;color:#000;font:13px monospace');
area.value = getSelection().toString();
const count = el('div', 'font-size:12px;color:#666');
const lines = () => area.value.split('\n');
const set = a => {
  area.value = a.join('\n');
  count.textContent = a.filter(x => x.trim()).length + ' 行';
};
p.body.append(area, button('重複を消す', () => set([...new Set(lines())])), button('並べ替え', () => set(lines().sort((a, b) => a.localeCompare(b, 'ja', { numeric: true })))), button('逆順', () => set(lines().reverse())), button('空行を消す', () => set(lines().filter(x => x.trim()))), button('前後の空白', () => set(lines().map(x => x.trim()))), button('番号を付ける', () => set(lines().map((x, i) => i + 1 + '. ' + x))), button('・を付ける', () => set(lines().map(x => x && '・' + x))), button('シャッフル', () => set(lines().map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]))), copyButton('コピー', () => area.value), count);
set(lines());
