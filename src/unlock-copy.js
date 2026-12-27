// @name コピー禁止を解除
// @category 画面の片付け
// @desc 選択・コピー・右クリックを使えるようにする
pageStyle('*{user-select:text!important;-webkit-user-select:text!important}');
for (const t of ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart', 'mousedown']) addEventListener(t, e => e.stopPropagation(), true);
toast('選択と右クリックを使えるようにしました（再読み込みで戻ります）');
