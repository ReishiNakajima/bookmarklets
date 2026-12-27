// @name 表から一括入力
// @category 仕事・表と入力
// @desc 表計算の1行を貼り、入力欄に順番に流し込む（送信しない）
const fields = [...document.querySelectorAll('input,textarea,select')].filter(e => e.offsetParent && !e.disabled && !e.readOnly && !/hidden|submit|button|checkbox|radio|file|password|image|reset/.test(e.type));
if (!fields.length) return toast('入力欄がありません');
const start = Math.max(0, fields.indexOf(document.activeElement));
const p = panel('pastefill', '表から一括入力', 360);
if (!p) return;
const input = area('表計算の1行（タブ区切り）や、1行1項目で貼る', '', 110);
p.body.append(el('div', 'font-size:12px', (start ? '選んでいた欄（' + (start + 1) + '番目）' : '最初の欄') + 'から順に入れます'), input, button('流し込む', () => {
  const values = input.value.replace(/\n$/, '').split(input.value.includes('\t') ? '\t' : '\n');
  let n = 0;
  values.forEach((v, i) => {
    const e = fields[start + i];
    if (!e || !v) return;
    const proto = e.tagName === 'SELECT' ? HTMLSelectElement : e.tagName === 'TEXTAREA' ? HTMLTextAreaElement : HTMLInputElement;
    const value = e.tagName === 'SELECT' ? ([...e.options].find(o => o.text.trim() === v.trim()) || { value: v }).value : v;
    Object.getOwnPropertyDescriptor(proto.prototype, 'value').set.call(e, value);
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
    n++;
  });
  toast(n + ' 欄に入れました。内容を確認してから送信してください');
}));
