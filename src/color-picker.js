// @name 色を拾う
// @category ページ点検
// @desc 画面の好きな場所の色コードをコピー
if (!window.EyeDropper) return toast('このブラウザは色の取得に対応していません');
try {
  const { sRGBHex } = await new EyeDropper().open();
  await copy(sRGBHex);
  toast(sRGBHex + ' をコピーしました');
} catch (e) {}
