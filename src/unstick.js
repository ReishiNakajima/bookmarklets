// @name 追従を止める
// @category 画面の片付け
// @desc 画面に貼り付くヘッダーや広告を、スクロールで流れるようにする
let n = 0;
for (const e of document.body.querySelectorAll('*')) {
  const pos = getComputedStyle(e).position;
  if (pos !== 'fixed' && pos !== 'sticky') continue;
  restyle(e, { position: pos === 'fixed' ? 'absolute' : 'static' });
  n++;
}
toast(n ? n + ' か所の追従を止めました（再読み込みで戻ります）' : '追従する部分はありません');
