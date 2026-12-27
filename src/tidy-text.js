// @name 表記そろえ
// @category 文章の仕事
// @desc 選んだ文章の全角英数字・半角カナ・余分な空白を直してコピー
function tidy(s) {
  return s
    // 全角の英数字は半角に、半角カナは全角に（①や㎡などは変えない）
    .replace(/[Ａ-Ｚａ-ｚ０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[｡-ﾟ]+/g, k => k.normalize('NFKC'))
    .replace(/[ \t\u00a0]{2,}/g, ' ')
    .replace(/[ \t\u3000\u00a0]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// ---- 実行
const before = getSelection().toString();
if (!before.trim()) {
  toast('直したい文章を選んでから押してください');
  return;
}
await copy(tidy(before));
toast('表記をそろえてコピーしました');
