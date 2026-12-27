// @name メール文チェック
// @category 文章の仕事
// @desc 選んだ文や入力欄の、二重敬語・添付忘れ・長すぎる文を指摘
const active = document.activeElement;
const text = getSelection().toString().trim() || (active && (active.value || (active.isContentEditable ? active.innerText : '')) || '').trim();
const p = panel('mailcheck', 'メール文チェック', 360);
if (!p) return;
const area = el('textarea', 'width:100%;height:120px;box-sizing:border-box;border:1px solid #888;background:#fff;color:#000;font:13px sans-serif');
area.value = text;
area.placeholder = 'ここに貼り付けても調べられます';
const out = el('div');
const check = () => {
  const t = area.value;
  const found = [];
  for (const [re, msg] of [[/おっしゃられ|ご覧になられ|お見えになられ|お帰りになられ|召し上がられ/g, '二重敬語'], [/拝見させていただ|伺わせていただ|お伺いさせて/g, '敬語の重ね'], [/させていただ/g, '「させていただく」'], [/よろしかったでしょうか|のほう(を|は|が)|になります。/g, '言い回し'], [/(.)頭痛が痛い|まず最初|一番最初|後で後悔|各々それぞれ|いまだに未/g, '重ね言葉']]) {
    const m = t.match(re);
    if (m) found.push(msg + '：' + [...new Set(m)].join('、') + (m.length > 1 ? '（' + m.length + ' 回）' : ''));
  }
  if (/添付/.test(t)) found.push('「添付」とあります。ファイルを付けたか確認を');
  const long = sentences(t).filter(x => x.length > 80);
  if (long.length) found.push('80字を超える文が ' + long.length + ' 個：' + long[0].slice(0, 30) + '…');
  out.replaceChildren(...(t ? found.length ? found : ['気になる点は見つかりません'] : []).map(x => el('div', 'padding:2px 0', '・' + x)));
};
area.addEventListener('input', check);
check();
p.body.append(area, out);
