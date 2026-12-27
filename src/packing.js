// @name 持ち物チェック
// @category 旅行・おでかけ
// @desc 旅行の持ち物を確認するリスト
const p = panel('packing', '持ち物チェック', 280);
if (!p) return;
const info = el('div', 'font-weight:bold');
const items = ['財布', 'スマホ', '充電器・ケーブル', 'モバイルバッテリー', '鍵', '身分証', '保険証', 'チケット・予約番号', '着替え', '下着・靴下', '洗面用具', '常備薬', '眼鏡・コンタクト', 'ハンカチ・ティッシュ', '折りたたみ傘', 'エコバッグ', 'パスポート（海外）', '変換プラグ（海外）'];
const boxes = items.map(t => {
  const l = el('label', 'display:block;cursor:pointer');
  const c = el('input', 'margin-right:6px');
  c.type = 'checkbox';
  l.append(c, t);
  p.body.append(l);
  return { c, t };
});
const show = () => { info.textContent = '残り ' + boxes.filter(b => !b.c.checked).length + ' 個'; };
p.body.addEventListener('change', show);
p.body.append(info, copyButton('未チェックをコピー', () => boxes.filter(b => !b.c.checked).map(b => '□ ' + b.t).join('\n')));
show();
