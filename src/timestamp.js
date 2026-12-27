// @name タイムスタンプ変換
// @category 開発・変換
// @desc UNIX時間と日時を相互に変換
const p = panel('timestamp', 'タイムスタンプ変換', 340);
if (!p) return;
const input = field('秒・ミリ秒・日時の文字', getSelection().toString().trim() || String(Math.floor(Date.now() / 1000)));
input.addEventListener('keydown', e => e.stopPropagation());
const out = el('div', 'white-space:pre-line;font:13px monospace;margin-top:6px');
const run = () => {
  const t = input.value.trim();
  const d = /^\d+(\.\d+)?$/.test(t) ? new Date(t.length > 11 ? +t : +t * 1000) : new Date(t);
  out.textContent = isNaN(d) ? '読めません' : ['地域時刻：' + d.toLocaleString('ja-JP'), 'ISO（UTC）：' + d.toISOString(), '秒：' + Math.floor(d.getTime() / 1000), 'ミリ秒：' + d.getTime()].join('\n');
};
input.addEventListener('input', run);
run();
p.body.append(input, out, copyButton('コピー', () => out.textContent));
