// @name 要約の練習
// @category 勉強・語学
// @desc 読んだ内容を100字でまとめる練習
const p = panel('summary', '100字で要約', 380);
if (!p) return;
const input = area('本文を見ないで、要点を書いてみる', '', 110);
const count = el('div', 'font-weight:bold');
const show = () => {
  const n = input.value.replace(/\s/g, '').length;
  count.textContent = n + ' / 100 字';
  count.style.color = n > 100 ? '#c62828' : '#000';
};
input.addEventListener('input', show);
p.body.append(input, count, copyButton('コピー', () => input.value + '\n' + document.title + ' ' + location.href));
show();
