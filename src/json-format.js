// @name JSON整形
// @category 開発・変換
// @desc 選んだ文字や表示中のJSONを整形・圧縮する
const p = panel('json', 'JSON整形', 480);
if (!p) return;
const pre = document.body.children.length === 1 && document.body.firstElementChild.tagName === 'PRE' ? document.body.innerText : '';
const input = area('JSON を貼る', getSelection().toString() || pre, 90);
const out = el('pre', 'margin:6px 0 0;max-height:45vh;overflow:auto;background:#f4f4f4;padding:6px;font:12px/1.5 monospace;white-space:pre-wrap;word-break:break-all');
const run = indent => {
  if (!input.value.trim()) return;
  try {
    out.textContent = JSON.stringify(JSON.parse(input.value), null, indent);
  } catch (e) {
    out.textContent = 'JSON として読めません：' + e.message;
  }
};
p.body.append(input, button('整形', () => run(2)), button('1行に', () => run(0)), copyButton('コピー', () => out.textContent), out);
run(2);
