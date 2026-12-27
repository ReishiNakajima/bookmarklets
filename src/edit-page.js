// @name ページを下書き化
// @category 画面の片付け
// @desc ページの文字をその場で書き換えられる（自分の画面だけ）
const s = session('edit');
if (!s) return;
const before = document.designMode;
document.designMode = 'on';
s.onStop(() => { document.designMode = before; });
toast('文字を直接書き換えられます。もう一度押すと終了\n（自分の画面だけの変更です）');
