// @name 読む速さを測る
// @category 勉強・語学
// @desc 読み始めと読み終わりを押して、1分あたりの字数を出す
const chars = (getSelection().toString().trim() || mainNode().innerText).replace(/\s/g, '').length;
const p = panel('readspeed', '読む速さを測る（' + chars + ' 字）', 280);
if (!p) return;
let start = 0;
const out = el('div', 'font-weight:bold;margin-top:6px');
p.body.append(button('読み始め', () => {
  start = Date.now();
  out.textContent = '計測中…';
}), button('読み終わり', () => {
  if (!start) return;
  const min = (Date.now() - start) / 60000;
  out.textContent = '毎分 ' + Math.round(chars / min) + ' 字（' + Math.round(min * 60) + ' 秒）';
  start = 0;
}), out);
