// @name 会議の案内文
// @category 仕事・日程
// @desc 件名・日時・URLを入れて案内文を作る（招待文を選んでから押すとURLやIDを拾う）
const sel = getSelection().toString();
const url = (sel.match(/https:\/\/[\w.-]*(zoom\.us|meet\.google\.com|teams\.(microsoft|live)\.com|webex\.com)\/\S+/) || [''])[0];
const id = (sel.match(/(ミーティング|会議)\s*ID\s*[:：]\s*([\d ]+)/) || [])[2] || '';
const pass = (sel.match(/(パスコード|パスワード)\s*[:：]\s*(\S+)/) || [])[2] || '';
const p = panel('invite', '会議の案内文', 380);
if (!p) return;
const f = [['件名', ''], ['日時', ''], ['場所・URL', url], ['ID', id.trim()], ['パスコード', pass]].map(([name, v]) => {
  const i = field(name, v);
  i.addEventListener('keydown', e => e.stopPropagation());
  p.body.append(i);
  return [name, i];
});
const out = area('', '', 150);
const make = () => {
  out.value = '下記のとおり打ち合わせをお願いいたします。\n\n' + f.filter(x => x[1].value).map(x => '■' + x[0] + '：' + x[1].value).join('\n') + '\n\nよろしくお願いいたします。';
};
p.body.addEventListener('input', ev => { if (ev.target !== out) make(); });
make();
p.body.append(out, copyButton('コピー', () => out.value));
