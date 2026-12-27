// @name じゃま者消し
// @category 画面の片付け
// @desc 追従ヘッダーや全面バナーをクリックで消す（Z で戻す、Esc で終了）
const undo = [];
const unlock = () => {
  for (const node of [document.documentElement, document.body]) {
    const s = getComputedStyle(node);
    if (/hidden|clip/.test(s.overflowY)) node.style.setProperty('overflow', 'auto', 'important');
    if (s.position === 'fixed') node.style.setProperty('position', 'static', 'important');
  }
};
if (!window.__bmPick || window.__bmPick.name !== 'remove') {
  unlock();
  // showModal のダイアログは最前面に出て重ね表示より上になるので、先に閉じる
  for (const d of document.querySelectorAll('dialog:modal')) {
    d.close();
    undo.push(() => d.showModal());
  }
}
picker('remove', 'クリックで消す', node => {
  const restore = restyle(node, { display: 'none' });
  unlock();
  return restore;
}, undo);
